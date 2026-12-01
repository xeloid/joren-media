import { useEffect, useState } from "react";
import { COLLECTIONS as STATIC_COLLECTIONS } from "../data";

// Set to true to load content from Sanity. While false, the hooks return the
// static data in src/app/data and the Sanity client is never downloaded.
const SANITY_ENABLED = false;

// The Sanity client is only fetched when SANITY_ENABLED is true.
const loadSanity = () => import("../lib/sanity");

interface SanityImage {
  asset: { _ref: string; _type: string };
}

interface SanityCollection {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  cover?: SanityImage;
  photos?: (SanityImage & { _key: string; alt?: string; caption?: string })[];
  pixiesetUrl?: string;
}

interface SanitySiteSettings {
  heroImage?: SanityImage;
  heroAlt?: string;
  heroTagline?: string;
}

export interface Collection {
  slug: string;
  title: string;
  description: string;
  cover: string;
  photos: string[];
  pixiesetUrl?: string;
}

export interface SiteSettings {
  heroImageUrl?: string;
  heroAlt?: string;
  heroTagline?: string;
}

async function normalise(c: SanityCollection): Promise<Collection> {
  const { urlFor } = await loadSanity();
  return {
    slug: c.slug,
    title: c.title,
    description: c.description ?? "",
    cover: c.cover ? urlFor(c.cover).width(1200).height(800).fit("crop").url() : "",
    photos: (c.photos ?? []).map((p) => urlFor(p).width(1400).height(1000).fit("crop").url()),
    pixiesetUrl: c.pixiesetUrl,
  };
}

/** All collections. Starts with static data and swaps in Sanity content if enabled. */
export function useSanityCollections(): Collection[] {
  const [collections, setCollections] = useState<Collection[]>(STATIC_COLLECTIONS);

  useEffect(() => {
    if (!SANITY_ENABLED) return;
    let cancelled = false;
    loadSanity()
      .then(({ sanityClient, COLLECTIONS_QUERY }) =>
        sanityClient.fetch<SanityCollection[]>(COLLECTIONS_QUERY)
      )
      .then((data) => (data?.length ? Promise.all(data.map(normalise)) : null))
      .then((data) => {
        if (data && !cancelled) setCollections(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return collections;
}

/** One collection by slug, or null if it doesn't exist. */
export function useSanityCollection(slug: string): { collection: Collection | null; loading: boolean } {
  const staticMatch = STATIC_COLLECTIONS.find((c) => c.slug === slug) ?? null;
  const [fetched, setFetched] = useState<{ slug: string; collection: Collection | null } | null>(null);

  useEffect(() => {
    if (!SANITY_ENABLED) return;
    let cancelled = false;
    loadSanity()
      .then(({ sanityClient, COLLECTION_BY_SLUG_QUERY }) =>
        sanityClient.fetch<SanityCollection | null>(COLLECTION_BY_SLUG_QUERY, { slug })
      )
      .then((data) => (data ? normalise(data) : null))
      .then((collection) => {
        if (!cancelled) setFetched({ slug, collection });
      })
      .catch(() => {
        if (!cancelled) setFetched({ slug, collection: null });
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (!SANITY_ENABLED) return { collection: staticMatch, loading: false };
  if (fetched?.slug !== slug) return { collection: staticMatch, loading: true };
  return { collection: fetched.collection ?? staticMatch, loading: false };
}

/** Site-wide settings from Sanity, or null when Sanity is disabled or empty. */
export function useSiteSettings(): SiteSettings | null {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    if (!SANITY_ENABLED) return;
    let cancelled = false;
    loadSanity()
      .then(async ({ sanityClient, urlFor, SITE_SETTINGS_QUERY }) => {
        const data = await sanityClient.fetch<SanitySiteSettings | null>(SITE_SETTINGS_QUERY);
        if (!data || cancelled) return;
        setSettings({
          heroImageUrl: data.heroImage
            ? urlFor(data.heroImage).width(2400).height(1400).fit("crop").url()
            : undefined,
          heroAlt: data.heroAlt,
          heroTagline: data.heroTagline,
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return settings;
}
