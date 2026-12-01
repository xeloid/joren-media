# Jo Ren Media

Portfolio site for Jo Ren Media, an over and underwater photographer based in Jervis Bay.

Live: [jorenmedia.com.au](https://jorenmedia.com.au/)

## Stack

- React 18, TypeScript, React Router 7, Vite
- Tailwind CSS 4 plus BEM classes in `src/styles/components.css`
- Cloudflare Worker serving the built site and the contact form (`/api/contact`, sent via Resend)
- Sanity Studio in `studio-joren-media-website/` (not connected yet)

## Development

Requires Node.js 18+.

```bash
npm install
npm run dev        # local dev server
npm run build      # build to dist/
npm run preview    # build and run with the Worker
npm run typecheck
npm test           # Vitest: contact worker and collection data
```

CI (`.github/workflows/ci.yml`) runs the type check, tests and build on every pull request.

## Deployment

```bash
npm run deploy
```

Set `RESEND_API_KEY_PROD` in the Cloudflare dashboard. `TO_EMAIL` is optional and defaults to the Gmail address in `functions/_worker.ts`.

## Content

Collections, testimonials and clients live in `src/app/data/index.ts`.

Photos go in `public/images/collections/<Folder>/`, with a 600px copy of each in `thumbnails/` for cover images and bubbles. Hero and portrait photos are in `public/images/hero/`.

To load content from Sanity instead, set `SANITY_ENABLED = true` in `src/app/hooks/useSanityCollections.ts`. Run the studio with:

```bash
cd studio-joren-media-website
npm run dev
```

## License

All photography © Jo Ren Media. All rights reserved.
