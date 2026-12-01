# Jo Ren Media — Photography Portfolio Website

A professional photography and videography portfolio website for Jo Ren Media, showcasing underwater, brand, and lifestyle photography.

**Live site:** [jorenmedia.com.au](https://jorenmedia.com.au/)

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 18 + TypeScript |
| **Routing** | React Router v7 (SPA) |
| **Build Tool** | Vite |
| **Styling** | Tailwind CSS v4 + custom BEM CSS |
| **Icons** | Lucide React |
| **Hosting** | Cloudflare Workers (static assets) |
| **Contact form** | Worker route + Resend |
| **CMS** | Sanity.io (Studio included, optional) |

---

## Project Structure

```
JoRenMediaWebsite/
├── public/
│   └── images/
│       ├── collections/        # Photography collection images
│       ├── hero/               # Hero section images
│       └── logos/              # Client logos
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── layout/         # NavBar, Footer, Root
│   │   │   └── shared/         # Reusable components
│   │   ├── data/
│   │   │   └── index.ts        # Static site content (collections, testimonials, clients)
│   │   ├── hooks/              # Content hooks (static data, optional Sanity)
│   │   ├── lib/                # Image path helpers, Sanity client
│   │   └── pages/
│   │       └── home/           # Home page sections
├── functions/
│   └── _worker.ts              # Worker: /api/contact + static assets
├── studio-joren-media-website/ # Sanity Studio (optional CMS)
└── wrangler.jsonc              # Cloudflare deployment config
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Install dependencies
```bash
npm install
```

### Run development server
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

### Preview production build (with the Worker)
```bash
npm run preview
```

### Type check
```bash
npm run typecheck
```

---

## Deployment

The site is deployed as a **Cloudflare Worker** with static assets (see `wrangler.jsonc`).

```bash
npm run deploy
```

The Worker handles `POST /api/contact` and serves everything else from `dist/`.
Set `RESEND_API_KEY_PROD` (and optionally `TO_EMAIL`) in the Cloudflare dashboard.

---

## Content Management

Site content (collections, testimonials, clients) is managed in:

```
src/app/data/index.ts
```

A **Sanity Studio** is included in `studio-joren-media-website/` for future CMS integration.
To switch the site over, set `SANITY_ENABLED = true` in `src/app/hooks/useSanityCollections.ts`.

```bash
# Run Sanity Studio locally
cd studio-joren-media-website
npm run dev
```

---

## Collections

Photography collections are stored in `public/images/collections/` with one folder per collection:

| Folder | Collection |
|---|---|
| `SydneyWeekenderWoebegone/` | Sydney Weekender × Woebegone |
| `Sealife/` | Sealife |
| `WoebegoneDiveShopProducts/` | Woebegone Dive |
| `AprilScubaPhotos/` | Jervis Bay Diving |
| `SeasideScoops/` | Seaside Scoops |
| `PippyGirl/` | Pippy Girl |

---

## Features

- Photography collections with a masonry gallery
- Depth gauge scroll indicator on the home page
- Draggable sea-life bubbles on the My Story page
- "Ocean" button that releases floating sea-life bubbles
- Responsive layout
- Contact form with honeypot and time-trap spam protection
- Testimonials with read more/less

---

## License

All photography © Jo Ren Media. All rights reserved.
