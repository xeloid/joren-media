import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";

// ─── Client ───────────────────────────────────────────────────────────────────

export const sanityClient = createClient({
  projectId: "ivha5gu1",
  dataset: "production",
  apiVersion: "2026-05-15",
  useCdn: import.meta.env.PROD, // CDN in production, direct API in dev
});

// ─── Image URL builder ────────────────────────────────────────────────────────

const builder = createImageUrlBuilder(sanityClient);

/** Build a Sanity image URL with optional width/height.
 *
 * Usage:
 *   urlFor(photo.cover).width(1200).height(800).url()
 *   urlFor(photo.cover).url()
 */
export const urlFor = (source: SanityImageSource) => builder.image(source);

// ─── GROQ queries ─────────────────────────────────────────────────────────────

/** All published collections, ordered by the `order` field then title. */
export const COLLECTIONS_QUERY = `
  *[_type == "collection"] | order(order asc, title asc) {
    _id,
    title,
    "slug": slug.current,
    description,
    cover,
    "photoCount": count(photos),
    photos[] {
      _key,
      asset,
      alt,
      caption
    },
    featured,
    pixiesetUrl
  }
`;

/** A single collection by slug. */
export const COLLECTION_BY_SLUG_QUERY = `
  *[_type == "collection" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    description,
    cover,
    photos[] {
      _key,
      asset,
      alt,
      caption
    },
    pixiesetUrl
  }
`;

/** Site-wide settings (singleton). */
export const SITE_SETTINGS_QUERY = `
  *[_type == "siteSettings"][0] {
    heroImage,
    heroAlt,
    heroHeading,
    heroTagline,
    instagramUrl,
    email
  }
`;
