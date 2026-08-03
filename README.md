# Sheba Fernandes — AI Engineer Portfolio

A premium, animated portfolio built like a private AI lab. Deep blacks,
restrained gold, serif × mono typography, a Three.js neural core, smooth
scrolling and scroll-driven storytelling.

**Stack:** React · Vite · Tailwind CSS · Three.js (r128) · GSAP + ScrollTrigger ·
Lenis · Framer Motion.

## 1. Install dependencies

```bash
npm install
```

## 2. Run locally

```bash
npm run dev
```

Open the printed URL (default **http://localhost:5173**).
Build for production with `npm run build`, preview it with `npm run preview`.

> Tip: append `?motion=on` to force the full animation even if your OS has
> "reduce motion" enabled, or `?motion=off` to preview the reduced-motion build.

## 3. Replace GitHub / LinkedIn / email links

All links live in **`src/data/personal.js`** (each placeholder is marked `TODO`):

```js
email: 'shebafernandes5@gmail.com',
github: 'https://github.com/your-username',    // ← replace
linkedin: 'https://linkedin.com/in/your-handle', // ← replace
```

These feed the Hero, Contact and Footer automatically — change them once here.

## 4. Replace the résumé

The "Download résumé" links point to **`public/Sheba_Resume.pdf`**.
Drop a new file at that exact path (same name) to update it — or change the
`resume` path in `src/data/personal.js`.

## 5. Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Vercel auto-detects **Vite**. Confirm the defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
4. **Deploy.** Every push to the main branch redeploys automatically.

CLI alternative:

```bash
npm i -g vercel
vercel        # preview deploy
vercel --prod # production deploy
```

## Editing content

Content is separated from components — edit these and the UI updates:

| File | Controls |
| --- | --- |
| `src/data/personal.js` | Name, title, intro, education, stats, links |
| `src/data/experience.js` | Internship + month-by-month timeline |
| `src/data/projects.js` | Featured projects (add a `link` to enable the button) |
| `src/data/skills.js` | Tech stack, constellation, AI Lab, architecture nodes |
| `src/data/achievements.js` | Hackathons & recognition |

## Project structure

```
src/
├── components/   UI sections (Hero, About, Experience, Projects, …)
├── three/        AIOrb (neural core), ParticleField, env map
├── hooks/        useLenis, useCountUp
├── lib/          pointer tracker, reduced-motion/mobile helpers
├── animations/   shared scroll reveals
├── data/         all editable content
└── App.jsx
```

## Notes

- **3D** is built entirely from primitives (icosahedron, torus, points,
  planes) with metallic PBR materials and a procedural environment map — no GLB
  or image-to-3D.
- **Accessibility:** semantic sections, keyboard-focusable controls, visible
  focus rings, and full `prefers-reduced-motion` support (smooth scroll and
  heavy animation are disabled, content stays fully visible).
- **Performance:** one shared pointer listener (no per-mouse React state), the
  hero renderer pauses when off-screen, particle counts scale down on mobile.
