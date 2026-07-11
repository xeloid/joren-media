# Jo Ren Media — Photography Portfolio Website

A professional photography and videography portfolio website for Jo Ren Media, showcasing underwater, brand, and lifestyle photography.

🌐 **Live site:** [jorenmedia.com.au](https://jorenmedia-website.pages.dev)

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 19 + TypeScript |
| **Routing** | React Router v7 (SPA) |
| **Build Tool** | Vite |
| **Styling** | Tailwind CSS v4 + Custom BEM CSS |
| **UI Components** | shadcn/ui + Lucide React icons |
| **Hosting** | Cloudflare Pages |
| **Serverless** | Cloudflare Workers (contact form API) |
| **CMS** | Sanity.io (Studio included, optional) |
| **Version Control** | Git + GitHub |

---

## Project Structure

```
JoRen media/
├── public/
│   └── images/
│       ├── collections/        # Photography collection images
│       ├── hero/               # Hero section images
│       └── logos/              # Client logos
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── layout/         # NavBar, Footer, Root
│   │   │   ├── shared/         # Reusable components
│   │   │   └── ui/             # shadcn/ui primitives
│   │   ├── data/
│   │   │   └── index.ts        # Static site content (collections, testimonials, clients)
│   │   ├── lib/                # Utilities (images, Sanity client, theme)
│   │   └── pages/
│   │       └── home/           # Home page sections
├── functions/
│   └── api/
│       └── contact.ts          # Cloudflare Worker — contact form handler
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

### Preview production build
```bash
npm run preview
```

---

## Deployment

The site is deployed to **Cloudflare Pages** with automatic builds from the `main` branch.

```bash
# Deploy manually
npx wrangler pages deploy dist
```

The contact form API runs as a **Cloudflare Worker** at `/api/contact`.

---

## Content Management

Site content (collections, testimonials, clients, products) is managed in:

```
src/app/data/index.ts
```

A **Sanity Studio** is included in `studio-joren-media-website/` for future CMS integration.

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

- 📸 **Photography collections** with masonry gallery layout
- 🌊 **Ocean-themed UI** with depth gauge scroll indicator
- 🫧 **Interactive bubbles** on My Story page (draggable, spring-back)
- 🎨 **Theme toggle** with floating bubble animation
- 📱 **Fully responsive** — mobile-first design
- 📬 **Contact form** with spam protection (honeypot)
- 🛒 **Store page** for prints and merchandise
- ⭐ **Testimonials** with read more/less toggle

---

## License

All photography © Jo Ren Media. All rights reserved.
