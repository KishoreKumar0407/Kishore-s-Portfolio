# Kishore K — Developer Portfolio

A premium, production-ready developer portfolio built with **Next.js 15**, **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| React Type Animation | Typing effect |
| React CountUp | Animated counters |
| React Intersection Observer | Scroll triggers |
| Lucide React | Icons |
| Google Fonts (Syne + DM Sans + JetBrains Mono) | Typography |

---

## 📁 Folder Structure

```
kishore-portfolio/
├── app/
│   ├── globals.css          # Global styles, CSS variables, utilities
│   ├── layout.tsx           # Root layout with metadata & fonts
│   └── page.tsx             # Main page composition
├── components/
│   ├── Navbar.tsx           # Sticky navbar with scroll detection
│   ├── Footer.tsx           # Footer with social links
│   ├── ui/
│   │   ├── CursorGlow.tsx   # Mouse-following glow effect
│   │   ├── ScrollProgress.tsx # Top scroll progress bar
│   │   └── SectionHeader.tsx  # Reusable section header
│   └── sections/
│       ├── HeroSection.tsx      # Hero with typing animation & CTAs
│       ├── AboutSection.tsx     # About with animated stat cards
│       ├── SkillsSection.tsx    # Categorized skills with progress bars
│       ├── ProjectsSection.tsx  # Filterable glassmorphism project cards
│       ├── ExperienceSection.tsx # Animated timeline
│       ├── ResumeSection.tsx    # Resume download section
│       └── ContactSection.tsx   # Contact form + social links
├── public/
│   └── Kishore_K_CV.pdf     # Place your resume here
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## ⚡ Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# 1. Clone or download the project
cd kishore-portfolio

# 2. Install dependencies
npm install

# 3. Add your resume
# Place your CV at: public/Kishore_K_CV.pdf

# 4. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🎨 Customization Guide

### Colors (tailwind.config.ts)
```typescript
colors: {
  background: "#0F172A",    // Page background
  primary: "#8B5CF6",       // Purple accent
  secondary: "#06B6D4",     // Cyan accent
  foreground: "#F8FAFC",    // Text color
  muted: "#94A3B8",         // Secondary text
}
```

### Update Your Info
- **Personal details**: `components/sections/HeroSection.tsx`
- **About text**: `components/sections/AboutSection.tsx`
- **Projects**: `components/sections/ProjectsSection.tsx`
- **Skills**: `components/sections/SkillsSection.tsx`
- **Timeline**: `components/sections/ExperienceSection.tsx`
- **Social links**: `components/Navbar.tsx`, `components/Footer.tsx`

### Add Your Resume
Place your PDF at `public/Kishore_K_CV.pdf`. The download button will link to it automatically.

---

## 🌐 Deploy to Vercel

### Option 1: Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

### Option 2: GitHub Integration
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Click **Deploy** — zero configuration needed

### Option 3: Vercel Dashboard
1. Zip the project (exclude `node_modules` and `.next`)
2. Drag & drop to [vercel.com/new](https://vercel.com/new)

---

## ✨ Features

- **Dark futuristic UI** with glassmorphism cards
- **Sticky navbar** with active section detection
- **Typing animation** in hero section
- **Animated counters** in About section
- **Skill progress bars** with scroll-triggered animation
- **Filterable projects** with glassmorphism cards
- **Alternating timeline** for experience/education
- **Contact form** with validation
- **Cursor glow** effect (desktop)
- **Scroll progress bar** at top
- **Scan-line animation** overlay
- **Floating tech badges** in hero
- **Mobile-first** fully responsive design
- **SEO optimized** with metadata
- **Smooth scroll** between sections
- **Framer Motion** page & section transitions

---

## 📝 License

MIT — free to use and modify for your own portfolio.

---

**Built by Kishore K · Chennai, India**
