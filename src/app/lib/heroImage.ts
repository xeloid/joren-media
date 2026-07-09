// Pure, dependency-free helper for building the hero image URL.
//
// It is used in TWO places that MUST produce byte-identical URLs:
//   1. vite.config.ts — injects <link rel="preload"> into index.html at build
//   2. HeroSection.tsx — sets the <img src>
//
// If the two URLs differ by even one character, the browser will not reuse the
// preloaded image and will download it twice. Keeping this logic in one shared
// function guarantees they always match.

const SANITY_PROJECT_ID = "ivha5gu1";
const SANITY_DATASET = "production";

/**
 * Convert a Sanity image asset `_ref` into a CDN URL.
 * ref format: image-{assetId}-{width}x{height}-{ext}
 */
export function buildHeroImageUrl(
  ref: string,
  w = 2400,
  h = 1400
): string | null {
  const match = /^image-([a-f0-9]+)-(\d+x\d+)-(\w+)$/.exec(ref);
  if (!match) return null;
  const [, assetId, dimensions, ext] = match;
  return (
    `https://cdn.sanity.io/images/${SANITY_PROJECT_ID}/${SANITY_DATASET}` +
    `/${assetId}-${dimensions}.${ext}?w=${w}&h=${h}&fit=crop&auto=format`
  );
}
