import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { COLLECTIONS, FEATURED_SLUG } from "./index";

const publicPath = (src: string) => resolve(__dirname, "../../../public", src.replace(/^\//, ""));

describe("collections data", () => {
  it("has unique slugs", () => {
    const slugs = COLLECTIONS.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("features an existing collection with enough photos for the mosaic", () => {
    const featured = COLLECTIONS.find((c) => c.slug === FEATURED_SLUG);
    expect(featured).toBeDefined();
    expect(featured!.photos.length).toBeGreaterThanOrEqual(6);
  });

  it.each(COLLECTIONS.map((c) => [c.slug, c] as const))("%s: every image exists in public/", (_slug, c) => {
    const missing = [c.cover, ...c.photos].filter((src) => !existsSync(publicPath(src)));
    expect(missing).toEqual([]);
  });
});
