# ODA Primary Health Care Network — Homepage Revamp

React 19 + Vite homepage redesign for https://odahealth.org. All copy, locations, services,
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
- `src/styles.css` — brand tokens (navy `#1E3F86`, sky `#42B3E5`, warm neutral) and layout

Inner-page links currently point to the existing odahealth.org pages.
