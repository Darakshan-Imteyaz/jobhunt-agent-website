# JobHunt Agent — website

Landing page for [JobHunt Agent](https://github.com/Darakshan-Imteyaz/jobhunt-agent), the local-first AI job-hunting desktop app for macOS and Windows.

This repository contains **only the static marketing/download site**. It does not run or contain the app's backend; downloads come straight from the app's GitHub Releases.

## How downloads work

Buttons link to GitHub's *latest release* URLs, so new app releases need no website change:

| Platform | URL |
|---|---|
| macOS (Apple Silicon) | `https://github.com/Darakshan-Imteyaz/jobhunt-agent/releases/latest/download/JobHuntAgent-macOS-arm64.dmg` |
| Windows 10/11 x64 | `https://github.com/Darakshan-Imteyaz/jobhunt-agent/releases/latest/download/JobHuntAgent-Windows-x64-Setup.exe` |

The version number, release date and file sizes are read from the GitHub API at page load (falls back to the version in `src/config.js`).
Keep the asset names above unchanged in the app's release workflow.

## Develop

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # static output in dist/
npm run preview   # serve the production build
```

## Deploy

* **GitHub Pages** (configured): every push to `main` builds and deploys via `.github/workflows/pages.yml`.
* **Vercel** (optional): import this repo at vercel.com/new — `vercel.json` already sets the Vite build (`npm run build` → `dist`). No environment variables are needed.

## Structure

```
index.html          page markup (SEO meta, JSON-LD, all sections)
src/style.css       design system matching the desktop app
src/main.js         nav, scroll reveals, screenshot tabs, OS detection, release info
src/config.js       repository / asset names
public/screens/     real screenshots of the app (sample resume, jobs from a live scan)
```

License: MIT.
