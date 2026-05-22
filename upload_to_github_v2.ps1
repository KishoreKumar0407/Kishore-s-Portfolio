param(
    [string]$RepoOwner = "KishoreKumar0407",
    [string]$RepoName  = "Kishore-s-Portfolio",
    # [string]$Pat = "<YOUR_GITHUB_PAT>"  # PAT removed for security
)

$baseApi = "https://api.github.com/repos/$RepoOwner/$RepoName"
$headers = @{ Authorization = "token $Pat"; "User-Agent" = "PowerShell" }

# Helper to call GitHub API with JSON body
function Invoke-GitHub([string]$Method, [string]$Url, $Body = $null) {
    $params = @{Method = $Method; Uri = $Url; Headers = $headers; ContentType = "application/json"; UseBasicParsing = $true}
    if ($Body -ne $null) { $params.Body = (ConvertTo-Json $Body -Depth 10) }
    return Invoke-RestMethod @params -ErrorAction Stop
}

# Get all files (exclude .git and node_modules)
$files = Get-ChildItem -Path "e:\portfolio" -Recurse -File | Where-Object { $_.FullName -notmatch "\\\.git\\" -and $_.FullName -notmatch "node_modules" }
Write-Host "Uploading $($files.Count) files to GitHub repository $RepoOwner/$RepoName..."

foreach ($file in $files) {
    $relativePath = $file.FullName.Substring(("e:\\portfolio".Length + 1)) -replace "\\", "/"
    $bytes = [System.IO.File]::ReadAllBytes($file.FullName)
    $contentB64 = [Convert]::ToBase64String($bytes)
    $url = "$baseApi/contents/$relativePath"
    $body = @{
        message = "Add $relativePath"
        content = $contentB64
        branch  = "main"
    }
    try {
        $response = Invoke-GitHub -Method PUT -Url $url -Body $body
        Write-Host "Uploaded: $relativePath"
    } catch {
        # If file already exists, attempt an update by retrieving its sha first
        if ($_.Exception.Response.StatusCode -eq 409) {
            # File exists – fetch its current sha
            $existing = Invoke-GitHub -Method GET -Url $url
            $body.sha = $existing.sha
            $response = Invoke-GitHub -Method PUT -Url $url -Body $body
            Write-Host "Updated: $relativePath"
        } else {
            Write-Error "Failed to upload $relativePath : $_"
        }
    }
}

Write-Host "All files processed."
