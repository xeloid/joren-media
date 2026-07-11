import { useEffect, useState } from "react";
import {
  sanityClient,
  urlFor,
  COLLECTIONS_QUERY,
  COLLECTION_BY_SLUG_QUERY,
  SITE_SETTINGS_QUERY,
} from "../lib/sanity";
import { COLLECTIONS as STATIC_COLLECTIONS, FEATURED_SLUG } from "../data";

// ─── Feature flag ─────────────────────────────────────────────────────────────
// Set to true when you're ready to connect Sanity CMS.
// While false, all hooks return static data immediately with no API calls.
const SANITY_ENABLED = false;

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SanityPhoto {
  _key: string;
  asset: { _ref: string; _type: string };
  alt?: string;
  caption?: string;
}

export interface SanityCollection {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  cover?: { asset: { _ref: string; _type: string } };
  photoCount?: number;
  photos?: SanityPhoto[];
  featured?: boolean;
  pixiesetUrl?: string;
}

export interface SiteSettings {
  heroImage?: { asset: { _ref: string; _type: string } };
  heroAlt?: string;
  heroHeading?: string;
  heroTagline?: string;
  instagramUrl?: string;
  email?: string;
}

// ─── Normalised shape (matches what the pages already expect) ─────────────────

export interface NormalisedCollection {
  slug: string;
  title: string;
  description: string;
  /** URL string ready to drop into <img src> */
  cover: string;
  /** Array of URL strings ready to drop into <img src> */
  photos: string[];
  pixiesetUrl?: string;
}

function normalise(c: SanityCollection): NormalisedCollection {
  return {
    slug: c.slug,
    title: c.title,
    description: c.description ?? "",
    cover: c.cover
      ? urlFor(c.cover).width(1200).height(800).fit("crop").url()
      : "",
    photos: (c.photos ?? []).map((p) =>
      urlFor(p.asset).width(1400).height(1000).fit("crop").url()
    ),
    pixiesetUrl: c.pixiesetUrl,
  };
}

// ─── Hook: all collections ────────────────────────────────────────────────────

/**
 * Returns collections from Sanity when available, falling back to the
 * hard-coded static data while loading or if Sanity has no documents yet.
 */
export function useSanityCollections(): {
  collections: NormalisedCollection[];
  loading: boolean;
  fromSanity: boolean;
} {
  const [collections, setCollections] = useState<NormalisedCollection[]>(
    // Start with static data so the page renders immediately
    STATIC_COLLECTIONS as NormalisedCollection[]
  );
  const [loading, setLoading] = useState(true);
  const [fromSanity, setFromSanity] = useState(false);

  useEffect(() => {
    if (!SANITY_ENABLED) {
      setLoading(false);
      return;
    }
    sanityClient
      .fetch<SanityCollection[]>(COLLECTIONS_QUERY)
      .then((data) => {
        if (data && data.length > 0) {
          setCollections(data.map(normalise));
          setFromSanity(true);
        }
        // If Sanity returns nothing, keep the static fallback
      })
      .catch(() => {
        // Network error or project not yet set up — keep static data
      })
      .finally(() => setLoading(false));
  }, []);

  return { collections, loading, fromSanity };
}

// ─── Hook: single collection by slug ─────────────────────────────────────────

export function useSanityCollection(slug: string): {
  collection: NormalisedCollection | null;
  loading: boolean;
} {
  const staticMatch = STATIC_COLLECTIONS.find((c) => c.slug === slug) as
    | NormalisedCollection
    | undefined;

  const [collection, setCollection] = useState<NormalisedCollection | null>(
    staticMatch ?? null
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!SANITY_ENABLED) {
      setLoading(false);
      return;
    }
    sanityClient
      .fetch<SanityCollection | null>(COLLECTION_BY_SLUG_QUERY, { slug })
      .then((data) => {
        if (data) setCollection(normalise(data));
      })
      .catch(() => {
        // Keep static fallback
      })
      .finally(() => setLoading(false));
  }, [slug]);

  return { collection, loading };
}

// ─── Hook: site settings ──────────────────────────────────────────────────────

export function useSiteSettings(): {
  settings: SiteSettings | null;
  loading: boolean;
} {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!SANITY_ENABLED) {
      setLoading(false);
      return;
    }
    sanityClient
      .fetch<SiteSettings | null>(SITE_SETTINGS_QUERY)
      .then((data) => {
        if (data) setSettings(data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return { settings, loading };
}
