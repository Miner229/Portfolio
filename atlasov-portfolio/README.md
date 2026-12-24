# Timur Kuzhelev: portfolio website (EN / RU)

A mostly static, bilingual portfolio built with Next.js (App Router), TypeScript and Tailwind CSS 4.
No database and no backend. Pages are pre-rendered at build time.

## Requirements

- Node.js 20 or newer
- npm

## Commands

```bash
npm install        # install dependencies
npm run dev        # development server at http://localhost:3000
npm run typecheck  # TypeScript check
npm run build      # production build
npm test           # checks the built site over localhost (run build first)
npm run start      # serve the production build
```

Fonts (Golos Text, Sofia Sans Condensed) are fetched from Google Fonts during `npm run build` and then self-hosted, so the first build needs internet access. Both include Cyrillic.

## Languages

| Language | Address examples |
| --- | --- |
| English (default) | `/`, `/projects`, `/work/operator-workspace` |
| Russian | `/ru`, `/ru/projects`, `/ru/work/operator-workspace` |

The language switch in the header links to the same page in the other language. Each language has its own root layout (`app/(en)` and `app/(ru)/ru`) with thin page files that render shared components, so no cookies or middleware are needed.

## Editing content

Text lives in `data/`. Every visible string is written once per language with `l("English", "Русский")`.

| File | Content |
| --- | --- |
| `data/site.ts` | Name, headline, intro, About text, location, contacts |
| `data/services.ts` | "What I can take on" and the three "How we would work" steps |
| `data/ui.ts` | Interface labels, availability and time difference, chart text, 404 text |
| `data/projects.ts` | The three case studies (summary, diagram, case text) and the two smaller projects |
| `data/skills.ts` | Tool groups |

Two things live elsewhere:

- The response-time figures are drawn by `components/LatencyChart.tsx` (constants at the top). If they change, also update `data/projects.ts` and the link-preview images.
- `public/og-en.png` and `public/og-ru.png` are static 1200×630 images. Replace them if the name, role or figures change.

## Contacts

Email is the main contact and Telegram the second (`contact` in `data/site.ts`). Optional `linkedin` and `github` values appear in the footer when filled in. Empty values are never rendered. There is no contact form.

## Diagrams and screenshots

Each project has a `diagram`: rows of boxes, top to bottom. `own: true` marks what I built or worked on; `own: false` marks a system it connects to. To add a real screenshot under a diagram, put the image in `public/` and add to the project:

```ts
screenshot: { src: "/screens/name.png", alt: l("Describe the screen", "Опишите экран"), width: 1600, height: 1000 },
```

Check that you have the client's permission first.

## Download CV

Add either or both files to `public/`:

```
public/Timur-Kuzhelev-CV.pdf       # English
public/Timur-Kuzhelev-CV-ru.pdf    # Russian (the English file is used if this one is missing)
```

The link appears in the footer when a file exists. Rebuild after adding it. A CV published here is public, so leave out your home address and phone number unless you want them online.

## Site address

Canonical links, the sitemap and link previews use `NEXT_PUBLIC_SITE_URL` if set, otherwise Vercel's production domain, otherwise `https://portfolio-me-2f53.vercel.app`.

## Motion

The only animation is the "after" bar in the response-time chart, which moves from the old timing to the new one. `prefers-reduced-motion` turns it off. Without JavaScript all content stays visible.
