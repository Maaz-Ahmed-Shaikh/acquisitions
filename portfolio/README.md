# Maaz Ahmed Shaikh — Portfolio

Premium developer portfolio for **Maaz Ahmed Shaikh** (Cloud / DevOps / Software Developer).

Built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide**.

## Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://127.0.0.1:5173`).

```bash
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Deploy

### Vercel

1. Import this repository in [Vercel](https://vercel.com).
2. Framework preset: **Vite**.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Deploy.

Or CLI:

```bash
npx vercel
```

### Netlify

1. New site from Git in [Netlify](https://www.netlify.com).
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy.

`public/_redirects` includes an SPA fallback for client routes (hash/anchor navigation works either way).

## Updating content

| What                                   | Where                                         |
| -------------------------------------- | --------------------------------------------- |
| Name, links, roles, intro              | `src/data/content.ts` → `profile`             |
| About copy                             | `src/data/content.ts` → `about`               |
| Skill levels / categories              | `src/data/content.ts` → `skillCategories`     |
| Projects                               | `src/data/content.ts` → `projects`            |
| Timeline (edu / experience / training) | `src/data/content.ts` → `timeline`            |
| Resume PDF                             | Replace `public/Maaz_Ahmed_Shaikh_Resume.pdf` |
| K8s demo notes                         | `public/k8s-demo/README.md`                   |

No personal photo is used — the hero uses an abstract monogram visual (`src/components/HeroVisual.tsx`).

Theme preference is stored in `localStorage` under `maaz-portfolio-theme`.

## Identity

- Email: maazshaikh1231902f@gmail.com
- GitHub: https://github.com/Maaz-Ahmed-Shaikh
- LinkedIn: https://www.linkedin.com/in/maaz-shaikh-90829532b

## License

Personal portfolio — all rights reserved unless otherwise noted.
