# dev-portfolio

Personal website and CV of Gabriel Oyarzo, data engineer: [gabrieloyarzo.dev](https://gabrieloyarzo.dev).

One set of content files drives both the website and the PDF CV, so the two never drift apart.

## How it works

- `src/content/` is the single source of truth: profile, experience, education, skills, languages, case studies and projects (Astro content collections, schemas in `src/content/config.ts`).
- `src/pages/index.astro` renders the website. Projects shows case studies (`src/content/cases/`: problem, data, architecture, quality, results) and projects with `featured: true`; the section is hidden when there are none.
- `src/pages/cv.astro` renders the CV page. Site and CV show only skill groups with `featured: true`; the rest stay as the master record.
- `scripts/generate-cv.mjs` prints `/cv` to `public/Gabriel_Oyarzo_CV.pdf` with Playwright.

## Getting started

Requires Node.js and npm.

```bash
npm ci
npm run dev        # local site at http://localhost:4321
npm run build      # production build into dist/
npm run cv         # regenerate public/Gabriel_Oyarzo_CV.pdf
```

`npm run cv` needs a Playwright Chromium (`npx playwright install chromium`). Regenerate the PDF and commit it whenever content changes.

## Deployment

Built with the `@astrojs/cloudflare` adapter. Pushes to `main` are deployed to Cloudflare.

## Maintainer

Gabriel Oyarzo · [contacto@gabrieloyarzo.com](mailto:contacto@gabrieloyarzo.com)
