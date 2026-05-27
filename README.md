<div align="center">

# ⛏️ Minecraft Skin Gallery 🎮

**Look up any Minecraft player's skin — rendered in 3D in real-time.**

[![Astro](https://img.shields.io/badge/Astro-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![skinview3d](https://img.shields.io/badge/skinview3d-4B0082?style=for-the-badge&logo=three.js&logoColor=white)](https://github.com/bs-community/skinview3d)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

<br />

---

### 🚀 [Live Demo](https://minecraft-skin-gallery.netlify.app) ← Click to try it!

---

<br />

</div>

## ✨ Features

- 🔍 **Username Lookup** — Type any Minecraft IGN and see their skin instantly
- 🎭 **Auto Model Detection** — Slim (Alex) vs Default (Steve) arm models
- 🧣 **Cape Support** — Automatically loads capes for players who have them
- 🏃 **6 Animations** — Walk, Run, Fly, Wave, Crouch, Swim
- 🖱️ **Interactive 3D** — Drag to rotate, scroll to zoom
- 🟩 **Minecraft UI Theme** — Crafting-table inspired design with pixel fonts
- 📱 **Responsive** — Works on desktop, tablet, and mobile

## 🖼️ Preview

```
┌───────────────────────────────────────────┐
│  ⛏ Skin Gallery ⛏                       │
│  ┌─────────────────────┐  ┌────────────┐  │
│  │  ► Enter username    │  │  [Search]  │  │
│  └─────────────────────┘  └────────────┘  │
│  ┌──────────────────┐  ▶  ┌──────────┐    │
│  │  3D Skin Model   │     │  Result  │    │
│  │  (drag to spin)  │     │  Panel   │    │
│  └──────────────────┘     └──────────┘    │
│  [Walk ▼]  [🔃 Spin]                      │
│  ┌────────┐ ┌────────┐ ┌────────┐         │
│  │ Notch  │ │  jeb_  │ │ Dream  │  ...    │
│  └────────┘ └────────┘ └────────┘         │
└───────────────────────────────────────────┘
```

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [**Astro**](https://astro.build) 🚀 | Static site framework |
| [**skinview3d**](https://github.com/bs-community/skinview3d) 🎨 | Three.js-powered 3D Minecraft skin renderer |
| [**PlayerDB API**](https://playerdb.co) 🌐 | UUID lookup & player data |
| [**Minotar**](https://minotar.net) 🖼️ | Skin texture CDN |
| **Vanilla JS** 📜 | App logic (no framework bloat) |

## 🏗️ Project Structure

```
minecraft-skin-gallery/
├── public/
│   └── favicon.svg        # Grass block favicon
├── src/
│   ├── components/
│   │   └── App.astro      # Main UI component
│   ├── layouts/
│   │   └── Base.astro     # HTML shell
│   ├── pages/
│   │   └── index.astro    # Entry page
│   ├── scripts/
│   │   ├── api.js         # PlayerDB & Minotar API functions
│   │   ├── main.js        # App logic & event handlers
│   │   └── skinViewer.js  # skinview3d wrapper class
│   └── styles/
│       └── global.css      # Minecraft pixel theme
├── astro.config.mjs
├── package.json
└── README.md
```

## 🚀 Run Locally

```bash
# 1. Clone the repo
git clone https://github.com/veekshith177-bot/Minecraft-Skin-Gallery.git
cd Minecraft-Skin-Gallery

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
open http://localhost:4321/Minecraft-Skin-Gallery
```

## 🏭 Production Build

```bash
npm run build    # Outputs to dist/
npm run preview  # Preview the production build locally
```

## 📦 Deploy to Netlify

<a href="https://app.netlify.com/start/deploy?repository=https://github.com/veekshith177-bot/Minecraft-Skin-Gallery">
  <img src="https://www.netlify.com/img/deploy/button.svg" alt="Deploy to Netlify" height="36">
</a>

Or manually:
1. Push this repo to GitHub
2. Connect your repo on [Netlify](https://app.netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`

## 📄 License

MIT © [veekshith177-bot](https://github.com/veekshith177-bot)
