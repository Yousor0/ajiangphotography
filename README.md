# Andrew Jiang Photography

A modern, interactive photography portfolio website built to showcase my personal/professional photography work across multiple categories. Features a responsive image gallery system powered by AWS S3 and a custom editorial aesthetic.

![Portfolio Demo](/content/showcase.gif)

---

## Purpose

This portfolio serves as both a professional showcase and a booking platform for photography services, including portrait, travel, and graduation photography. Images are managed entirely through AWS S3, allowing the site to stay updated without code changes.

---

## Project Preview

**Deployment Link**: [https://andrewjiangphotos.com/](https://andrewjiangphotos.com/)

![Landing Page](/content/image.png)
![Latest Works](/content/image2.png)
![Image Preview](/content/image3.png)

## Tech Stack

| Layer         | Technology                                  |
| ------------- | ------------------------------------------- |
| Framework     | Next.js 16 (App Router), React 19           |
| Styling       | Tailwind CSS 4                              |
| Animations    | Framer Motion 12                            |
| Image Storage | Cloudflare R2 (two WebP derivatives/photo)  |
| Hosting       | Vercel                                      |
| Icons         | FontAwesome 7, React Icons                  |
| Linting       | ESLint 9 (`eslint-config-next`)             |

---

## Key Features

### R2 Image Manifest

Galleries are rendered on the server from a single `manifest.json` at the root of the public R2 bucket. The manifest is re-fetched at most every 5 minutes (`revalidate: 300`), so new uploads appear without a redeploy.

Every photo has exactly two files in R2, next to each other:

| File               | Width                                   | Used by          |
| ------------------ | --------------------------------------- | ---------------- |
| `<key>-grid.webp`  | 800px, WebP q80                         | Masonry grid     |
| `<key>-full.webp`  | 2400px (or source width if narrower), WebP q88 | Lightbox |

`<key>` is the photo's path without the `-grid`/`-full` suffix, e.g. `graduation/solos/2026-07-29/graduation-solo-20260729-001`. File names follow `{folder}-{subfolder}-{session}-{###}`, where a graduation session is its shoot date (with `b`, `c` … when two sessions share a date), so no client names appear in URLs; folders without a subfolder or session drop those parts (`people/people-001`, `travel/colorado/travel-colorado-001`). Images are served straight from R2 (`next/image` with `unoptimized`), so Vercel Image Optimization is never billed for already-optimized files.

### Responsive Masonry Grid

A custom masonry layout component adjusts column count based on viewport width — 1 column on mobile up to 5 columns on large desktop — using a `ResizeObserver` rather than CSS Grid breakpoints, giving full control over column distribution.

### Lightbox Image Preview

Clicking any gallery image opens a full-screen lightbox modal that loads the `-full` WebP (and preloads only the previous and next photo) with keyboard navigation (arrow keys to browse, Escape to close), responsive sizing, and smooth entrance/exit transitions.

### Scroll-Aware Sticky Header

The navigation header hides when scrolling down and reappears when scrolling up, keeping the viewport uncluttered during image browsing — a pattern common in editorial and portfolio sites.

### Framer Motion Animations

- Staggered fade + blur entrance animations on the hero page
- Per-character letter animations on hover (Y-axis movement)
- Auto-rotating hero background (most recent photos) with 5-second intervals and 1.5s easing transitions
- Scale and opacity transforms on interactive elements

### Portfolio Categories

- **Latest Works** — all images sorted by most recent upload
- **People** — portrait photography
- **Travel** — travel photography
- **Graduation** — split into solo and group shoots, with a dedicated pricing page

---

## Project Structure

```
ajiang-photography/
├── app/                     # Routes (App Router)
│   ├── layout.jsx           # Fonts (next/font), metadata, global CSS
│   ├── latestworks/         # / redirects here (see next.config.mjs)
│   ├── people/  travel/  creativeworks/
│   ├── graduations/         # /graduations, /graduations/solos, /graduations/groups
│   ├── about/  contact/
│   ├── not-found.jsx        # Real 404s
│   └── robots.js            # Disallows AI training crawlers (advisory)
├── components/
│   ├── animations/          # FloatIn, AnimatedLetters
│   ├── gallery/             # MasonryGrid, GridImage, Lightbox
│   └── Header, Navbar, Footer, Button, ContactForm ...
├── lib/
│   ├── images.js            # Server-only manifest fetch + folder helpers
│   └── imageUrls.js         # <key>-grid.webp / <key>-full.webp URL builders
├── public/                  # favicon
└── next.config.mjs
```

---

## Installation

**Prerequisites:** Node.js 20+, npm

```bash
git clone https://github.com/Yousor0/ajiangphotography.git
cd ajiangphotography
npm install
cp .env.example .env.local   # then set NEXT_PUBLIC_IMG_BASE
npm run dev
```

---

## Environment Variables

| Name                   | Where             | Purpose                                                   |
| ---------------------- | ----------------- | --------------------------------------------------------- |
| `NEXT_PUBLIC_IMG_BASE` | Vercel (all envs) | Public R2 base URL, e.g. `https://img.andrewjiangphotos.com` |

The app only reads public URLs, so it needs no R2 credentials.

`manifest.json` shape (grouped by top-level folder; width/height are from the `-full` file and prevent layout shift):

```json
{
  "people": [
    { "key": "people/IMG_0001", "lastModified": "2025-01-01T00:00:00Z", "width": 2400, "height": 1600 }
  ]
}
```

Top-level folders: `people`, `travel`, `graphics` (Creative Works), `graduation` (`graduation/solos/<date>/…`, `graduation/groups/<date>/…`), and optionally `misc`. Travel shows the `travel` folder. Latest Works shows everything except `misc` and `graphics`. Each path segment is URL-encoded.

---

## Available Scripts

```bash
npm run dev       # Next.js dev server
npm run build     # Production build
npm run start     # Serve the production build
npm run lint      # ESLint
```
