# Maaz Ahmed Shaikh — 3D Portfolio

Premium immersive portfolio built with **Next.js**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, **Drei**, **Framer Motion**, and **Lenis**.

> Turning Code Into Infrastructure. Building, Automating and Deploying the Future.

## Features

- Cinematic WebGL hero with abstract **MS digital core** (no personal photo)
- Editorial About, interactive Tech Universe, project showcase
- Interactive DevOps pipeline simulation
- Experience / education / training timeline (facts only)
- Contact form with client-side validation (mailto)
- Dark / light theme, reduced-motion + no-WebGL fallbacks
- SEO metadata, skip link, back-to-top, resume PDF download

## Quick start

```bash
cd portfolio-3d
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm start       # serve production build
npm run lint    # ESLint
```

## Content

Edit real data in `src/data/content.ts`.

Resume PDF: `public/Maaz_Ahmed_Shaikh_Resume.pdf`  
(sourced from the mixed AWS/DevOps resume).

## Projects shown

| Project | Notes |
|--------|--------|
| [Acquisitions API](https://github.com/Maaz-Ahmed-Shaikh/acquisitions) | Node/Express API with Docker + GitHub Actions |
| [Wanderlust Mega Project](https://github.com/Maaz-Ahmed-Shaikh/Wanderlust-Mega-Project) | MERN on AWS EKS / GitOps stack |
| Kubernetes Architecture Demo | Architecture showcase only — not a fake live demo |

## Deploy

- **Vercel / Netlify:** point the project root to `portfolio-3d/`
- **Cursor publish-app:** can propose from this folder after a successful local preview

## Accessibility & performance

- `prefers-reduced-motion` disables auto-orbit WebGL and uses CSS fallbacks
- WebGL capability check before mounting canvases
- Dynamic `ssr: false` imports for R3F scenes
- DPR capped for canvas renderers

## Honest claims only

No invented jobs, certifications, metrics, or live demo URLs.
AWS Cloud Practitioner is listed as a **course** (Bsoft), not an exam certificate.
