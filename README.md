# SysForge

Advanced PC diagnostic, repair, and optimization portal.
Live at: **https://aRCHITECT93.github.io/sysforge/**

## Stack
- React 18 + Vite 5
- GitHub Actions CI/CD → GitHub Pages
- Zero runtime dependencies beyond React

---

## First-time setup (do this once)

### 1. Create the GitHub repo

Go to https://github.com/new and create a repo named **exactly** `sysforge`
- Visibility: Public (required for free GitHub Pages)
- Do NOT initialize with README (you'll push the files yourself)

### 2. Enable GitHub Pages via Actions

In your new repo:
`Settings → Pages → Source → GitHub Actions`

### 3. Clone and push

```bash
# Clone the empty repo
git clone https://github.com/aRCHITECT93/sysforge.git
cd sysforge

# Copy all the project files into this folder, then:
git add .
git commit -m "Initial SysForge deployment"
git push origin main
```

That's it. GitHub Actions will run automatically and deploy to:
**https://aRCHITECT93.github.io/sysforge/**

First deploy takes ~2 minutes. After that every push to `main` redeploys.

---

## Local development

```bash
npm install
npm run dev
# → http://localhost:5173/sysforge/
```

## Build

```bash
npm run build
# Output in ./dist/
```

---

## Deploying the engine script alongside the site

Put `SysForge-Engine.ps1` in the `public/` folder:

```bash
cp /path/to/SysForge-Engine.ps1 public/SysForge-Engine.ps1
git add public/SysForge-Engine.ps1
git commit -m "Add engine script to public assets"
git push
```

It will be available at:
`https://aRCHITECT93.github.io/sysforge/SysForge-Engine.ps1`

The Download button in the portal already points there.

---

## Project structure

```
sysforge/
├── .github/workflows/deploy.yml   ← GitHub Actions CI/CD
├── public/
│   ├── favicon.svg
│   └── SysForge-Engine.ps1        ← drop the script here
├── src/
│   ├── App.jsx                    ← router + state
│   ├── main.jsx
│   ├── index.css
│   ├── data.js                    ← hardware DB + references
│   ├── styles.js                  ← shared style tokens
│   ├── components/
│   │   ├── Header.jsx
│   │   └── DownloadModal.jsx
│   └── pages/
│       ├── Home.jsx
│       ├── Scan.jsx
│       ├── Dashboard.jsx
│       ├── HardwareDB.jsx
│       └── Specs.jsx
├── index.html
├── vite.config.js
└── package.json
```
