# Ken Nabea — Portfolio

Personal portfolio for Ken Mugambi Nabea (Software Developer, Nairobi).

**Live:** https://ken-nabea.vercel.app/  
*(Until the Vercel alias is set, the current deployment may still be at https://portfolio-beta-ruby-6co084ux9o.vercel.app/)*

## Stack

Vite · React · TypeScript · custom CSS

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Content

All site copy lives in `src/data/content.ts`. The downloadable CV is `public/Ken-Mugambi-Nabea-CV-General.pdf`.

## Deploy

1. Push this repo to GitHub under `Nabea-ken`.
2. Import the repo in [Vercel](https://vercel.com) (framework preset: Vite).
3. In Vercel → Project → Settings → Domains, add **`ken-nabea.vercel.app`** (or rename the project) so production matches the OG URLs.
4. Redeploy after content changes — production URL is listed above once the alias is active.
