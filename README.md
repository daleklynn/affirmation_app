# I Am — Daily Affirmations

A serene, mobile-first affirmation practice inspired by the *"I am - Daily
Affirmations"* iOS app. Swipe through full-screen "I am…" cards, choose which
categories speak to you, favorite the ones that move you, and write your own.

Built with **Next.js 16** (App Router), **TypeScript**, **Tailwind CSS 4**, and
**Framer Motion** — exported as a fully static site. No backend, no
accounts, no API keys. All of your data stays on your device via
`localStorage`.

## Features

- **Swipe/Browse** — full-screen cards with smooth transitions. Swipe, click
  arrows, or press the arrow keys.
- **16 categories** with 320+ hand-written affirmations (self-love,
  confidence, abundance, calm, gratitude, and more).
- **Favorites** — tap a heart to save any affirmation.
- **Custom affirmations** — write, edit, and delete your own.
- **8 background themes** — warm gradients, ocean calm, forest deep,
  midnight sky, desert gold, and more.
- **Font size and appearance** settings.
- **Embeddable widget** at `/widget` — a rotating single-affirmation view
  designed to be dropped into an `<iframe>`.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see it.

## Build

```bash
npm run build
```

Produces a fully static site in `out/` (configured via `output: 'export'` in
`next.config.ts`).

## Deploying to GitHub Pages

This repository includes a workflow at `.github/workflows/deploy.yml` that:

1. Builds the site with the correct `basePath` for project pages.
2. Uploads `out/` as the Pages artifact.
3. Deploys it to GitHub Pages.

Enable Pages in **Settings → Pages → Source: GitHub Actions** and push to
`main`. Your site will be published at
`https://<you>.github.io/<repo>/`.

## Embedding the widget

Once deployed, drop this anywhere HTML is accepted:

```html
<iframe
  src="https://<you>.github.io/<repo>/widget"
  width="350"
  height="220"
  style="border:0;border-radius:16px"
  title="I Am - Daily Affirmation"
></iframe>
```

The widget auto-rotates a new affirmation every 10 seconds.

## Project structure

```
app/
  layout.tsx            Root layout, fonts, AppShell
  page.tsx              Main swipe viewer
  categories/page.tsx   Category picker
  favorites/page.tsx    Saved affirmations
  custom/page.tsx       Write your own
  settings/page.tsx     Theme, font size, appearance, embed snippet
  widget/page.tsx       Embeddable single-affirmation widget
components/
  AppShell.tsx          Wraps pages with TopBar + BottomNav
  TopBar.tsx            App title + settings gear
  BottomNav.tsx         Floating tab bar
  AffirmationCard.tsx   Full-bleed card with background + text
  SwipeContainer.tsx    Swipe / keyboard / button navigation
  FavoriteButton.tsx    Heart toggle
  PageShell.tsx         Shared page chrome for non-home routes
data/
  affirmations.ts       16 categories, 320+ affirmations
lib/
  storage.ts            localStorage helpers
  themes.ts             Background theme gradients
```

## License

MIT.
