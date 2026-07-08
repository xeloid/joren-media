
  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  # JoRenMediaWebsite


## JoRen Media — Project Overview

**JoRen Media** is a photography portfolio and store website for an over/underwater photographer based in Jervis Bay, Australia. It showcases collections, sells prints and merch, and handles commission enquiries.

---

### Stack

| Layer | Technology |
|---|---|
| **Framework** | React 18 (via `peerDependencies`) |
| **Build tool** | Vite 6 |
| **Language** | TypeScript |
| **Routing** | React Router v7 (`createBrowserRouter`) |
| **Styling** | Tailwind CSS v4 (via `@tailwindcss/vite` plugin) + custom CSS (BEM-style class names in `src/styles/`) |
| **Package manager** | pnpm (with `pnpm-workspace.yaml`) |

---

### Project Structure

```
src/
  main.tsx                  — entry point
  app/
    App.tsx                 — root component, wraps ThemeProvider + RouterProvider
    routes.tsx              — browser router definition
    lib/
      images.ts             — image path helpers (img for Unsplash, img_new for local)
      ThemeContext.tsx       — custom theme context (ocean / light / deep)
    data/
      index.ts              — all static data: COLLECTIONS, TESTIMONIALS, CLIENTS, PRODUCTS
    pages/
      home/                 — HomePage composed of section components
        HeroSection.tsx
        AboutSection.tsx
        CollectionsCarouselSection.tsx
        FeaturedCollectionSection.tsx
        TestimonialsSection.tsx
        ClientsSection.tsx
        HomeContactSection.tsx
      CollectionsPage.tsx
      CollectionDetailPage.tsx
      StorePage.tsx
      ContactPage.tsx
      MyStoryPage.tsx
    components/
      layout/               — Root, NavBar, Footer
      shared/               — SectionLabel, DepthGauge, ThemeToggle, ContactForm, ProductCard
      figma/                — ImageWithFallback (Figma Make scaffold component)
      ui/                   — shadcn/ui primitives (button, input, label, etc.)
  styles/
    theme.css               — CSS custom properties for the 3 themes
    components.css          — BEM component styles
    globals.css / fonts.css / tailwind.css / index.css
public/
  images/
    hero/                   — standalone hero images (JoWithSeal.jpg, Scuba Diver.jpg)
    collections/            — per-collection photo folders
```

---

### Key Libraries

**UI & Components**
- **Radix UI** — a full suite of headless, accessible primitives (accordion, dialog, dropdown, tabs, tooltip, etc.) — the foundation for the shadcn/ui components in `src/app/components/ui/`
- **shadcn/ui pattern** — thin wrappers over Radix UI with Tailwind styling (`class-variance-authority`, `clsx`, `tailwind-merge`)
- **Lucide React** — icon set (e.g. `ArrowRight` in the hero CTA)
- **MUI / Material UI** — also installed (`@mui/material`, `@mui/icons-material`) alongside Emotion, though appears to be from the Figma Make scaffold rather than actively used

**Animation & Interaction**
- **Motion** (`motion` v12, formerly Framer Motion) — animation library
- **Embla Carousel React** — the carousel used in `CollectionsCarouselSection`
- **React Slick** — alternative slider (also available)
- **React Responsive Masonry** — masonry grid layout for collection photo grids

**Forms & Data**
- **React Hook Form** — form handling (used in `ContactForm`)
- **Sonner** — toast notifications
- **Recharts** — charting library (available but likely unused in this portfolio context)
- **date-fns** — date utilities

**Theming**
- A custom `ThemeContext` provides three themes — `ocean`, `light`, and `deep` — persisted to `localStorage`. The active theme is applied as a class on `<html>` (e.g. `theme-ocean`), and CSS custom properties in `theme.css` do the rest.

**Image Handling**
- `img()` — Unsplash URL builder (used for placeholder/demo collections)
- `img_new()` — local image path builder, resolving to `/images/hero/`, `/images/collections/{folder}/`, or `/images/` depending on the collection argument

---

### Pages / Routes

| Route | Page |
|---|---|
| `/` | `HomePage` (multi-section landing page) |
| `/collections` | `CollectionsPage` — grid of all collections |
| `/collections/:slug` | `CollectionDetailPage` — individual collection with masonry photo grid |
| `/store` | `StorePage` — prints & merch for sale |
| `/contact` | `ContactPage` |
| `/story` | `MyStoryPage` |
