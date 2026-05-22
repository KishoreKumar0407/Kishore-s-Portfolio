param(
    [string]$RepoOwner = "KishoreKumar0407",
    [string]$RepoName  = "Kishore-portfolio",
    # [string]$Pat = "<YOUR_GITHUB_PAT>"  # PAT removed for security
)

$baseApi = "https://api.github.com/repos/$RepoOwner/$RepoName"
$headers = @{ Authorization = "token $Pat"; "User-Agent" = "PowerShell" }

# Helper to call GitHub API
function Invoke-GitHub([string]$Method, [string]$Url, $Body = $null) {
    $params = @{Method = $Method; Uri = $Url; Headers = $headers; ContentType = "application/json"; UseBasicParsing = $true}
    if ($Body -ne $null) { $params.Body = (ConvertTo-Json $Body -Depth 10) }
    $response = Invoke-RestMethod @params -ErrorAction Stop
    return $response
}

# 1. Gather all files (exclude .git and node_modules)
$files = Get-ChildItem -Path "e:\portfolio" -Recurse -File | Where-Object { $_.FullName -notmatch "\\\.git\\" -and $_.FullName -notmatch "node_modules" }

Write-Host "Found $($files.Count) files to upload."

# 2. Create blobs for each file and collect tree entries
$treeEntries = @()
foreach ($file in $files) {
    $relativePath = $file.FullName.Substring(("e:\\portfolio".Length + 1)) -replace "\\", "/"
    $contentBytes = [System.IO.File]::ReadAllBytes($file.FullName)
    $b64 = [Convert]::ToBase64String($contentBytes)
    $blob = Invoke-GitHub -Method POST -Url "$baseApi/git/blobs" -Body @{ content = $b64; encoding = "base64" }
    $treeEntries += @{ path = $relativePath; mode = "100644"; type = "blob"; sha = $blob.sha }
    Write-Host "Blob created for $relativePath"
}

# 3. Determine base tree (if main exists)
$baseTreeSha = $null
$parentCommitSha = $null
try {
    $ref = Invoke-GitHub -Method GET -Url "$baseApi/git/refs/heads/main"
    $parentCommitSha = $ref.object.sha
    $commit = Invoke-GitHub -Method GET -Url "$baseApi/git/commits/$parentCommitSha"
    $baseTreeSha = $commit.tree.sha
    Write-Host "Existing main branch found. Base tree SHA: $baseTreeSha"
} catch {
    Write-Host "Main branch does not exist. Creating initial commit."
}

# 4. Create tree
$treePayload = @{ tree = $treeEntries }
if ($baseTreeSha) { $treePayload.base_tree = $baseTreeSha }
$newTree = Invoke-GitHub -Method POST -Url "$baseApi/git/trees" -Body $treePayload
Write-Host "Tree created: $($newTree.sha)"

# 5. Create commit
$commitMessage = "Initial commit via API"
$commitPayload = @{ message = $commitMessage; tree = $newTree.sha }
if ($parentCommitSha) { $commitPayload.parents = @($parentCommitSha) }
$newCommit = Invoke-GitHub -Method POST -Url "$baseApi/git/commits" -Body $commitPayload
Write-Host "Commit created: $($newCommit.sha)"

# 6. Update or create main reference
try {
    Invoke-GitHub -Method PATCH -Url "$baseApi/git/refs/heads/main" -Body @{ sha = $newCommit.sha }
    Write-Host "Updated existing main branch."
} catch {
    Invoke-GitHub -Method POST -Url "$baseApi/git/refs" -Body @{ ref = "refs/heads/main"; sha = $newCommit.sha }
    Write-Host "Created new main branch."
}

Write-Host "Repository push complete."
