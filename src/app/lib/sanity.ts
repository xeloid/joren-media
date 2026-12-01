import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";

// Client

export const sanityClient = createClient({
  projectId: "ivha5gu1",
  dataset: "production",
  apiVersion: "2026-05-15",
  useCdn: import.meta.env.PROD,
});

// Image URL builder

const builder = createImageUrlBuilder(sanityClient);

/** Image URL builder, e.g. urlFor(photo).width(1200).url() */
export const urlFor = (source: SanityImageSource) => builder.image(source);

// GROQ queries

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
