# MA Portfolio v11 — React + Vite + Tailwind

## 🚀 Setup (3 steps)

### 1. Install Node.js
Download from: https://nodejs.org (LTS version)

### 2. Install dependencies
Open terminal in this folder and run:
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```
Open http://localhost:5173 in your browser.

---

## 📦 Build for production
```bash
npm run build
```
Output goes to the `dist/` folder — upload this to any hosting service.

---

## 🌐 Deploy options
- **Netlify**: Drag & drop the `dist/` folder at netlify.com/drop
- **Vercel**: `npx vercel` in the project root
- **GitHub Pages**: Push `dist/` to the `gh-pages` branch

---

## 📁 Project structure
```
src/
  components/
    Navbar.jsx       ← Glassmorphic bilingual navbar
    Hero.jsx         ← Hero with WebGL + 3D sphere + terminal
    About.jsx        ← About with skills & timeline
    Metrics.jsx      ← Counter stats section
    Services.jsx     ← Services grid
    Projects.jsx     ← Project cards with immersive hover
    Contact.jsx      ← Contact links & card
    Footer.jsx       ← Footer
    HireWizard.jsx   ← 4-step project request wizard
    Chatbot.jsx      ← Smart AI-style chatbot
    Terminal.jsx     ← Developer terminal (commands)
    Settings.jsx     ← Theme customizer panel
    PlasmaCanvas.jsx ← WebGL plasma background
    ParticleSphere.jsx ← Three.js 3D particle sphere
  data/
    content.js       ← All EN + AR strings
  hooks/
    useLang.js       ← Language toggle hook
    useReveal.js     ← Scroll reveal hook
    useSound.js      ← Sound effects hook
```

---

## ✨ Features
- WebGL Plasma background (fragment shaders)
- Three.js 3D particle sphere
- Full EN/AR bilingual with RTL support
- Hire Me Wizard (4-step WhatsApp project brief)
- Developer Terminal with 10 commands
- Smart Chatbot
- Exit popup (25s delay)
- Magnetic cursor + buttons
- Cinematic scroll reveals
- Achievement badges
- Flip business card
- Sound effects
- Theme customizer (5 colors)
- Font size control
