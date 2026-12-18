# ODA Primary Health Care Network — Homepage Revamp

React 19 + Vite + GSAP (ScrollTrigger, SplitText) homepage redesign for https://odahealth.org. All copy, locations, services,
insurance plans and images were crawled from the live site (`src/data/site.js`, `public/images/`).

## Run locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. In Vercel → "Add New Project" → import the repo. The framework is detected as **Vite**
   (`vercel.json` already sets build `npm run build` and output `dist`).
3. Or from the CLI: `npx vercel` (preview) then `npx vercel --prod`.

## Structure
- `src/data/site.js` — single source of content (edit text, phones, hours here)
- `src/components/` — Header, Sections (Hero, Stats, Services, Locations, Insurance…), Footer
- `src/lib/animations.js` — all scroll animations (opt-in via `data-split`, `data-fade`, `data-stagger`, `data-count`, `data-reveal-img`, `data-parallax`, `data-scale`)
- `src/styles.css` — design tokens (navy `#1F3D85`, soft gray `#F4F6FA`, Geist) and layout

Inner-page links currently point to the existing odahealth.org pages.
