// ─── Image Helpers ────────────────────────────────────────────────────────────

export interface PhotoAsset {
  src: string;
  width: number;
  height: number;
  id: string;
}

/** Unsplash convenience helper */
export const img = (id: string, w: number, h: number): string =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format`;

const BASE_URL = import.meta.env.BASE_URL ?? "/";

/** Local image helper — generates absolute path from /public/images/.
 *  - Pass a collection name to resolve from /public/images/collections/{collection}/
 *  - Pass "hero" to resolve from /public/images/hero/
 *  - Leave collection empty ("") to resolve directly from /public/images/
 *  - Pass thumbnail: true to use the resized thumbnail version (600px max) */
export const img_new = (
  collection: string,
  filename: string,
  w: number,
  h: number,
  ext: "jpg" | "png" = "jpg",
  thumbnail = false
): PhotoAsset => {
  const base = BASE_URL.replace(/\/$/, "");
  const src = collection === ""
    ? `${base}/images/${filename}.${ext}`
    : collection === "hero"
      ? `${base}/images/hero/${filename}.${ext}`
      : thumbnail
        ? `${base}/images/collections/${collection}/thumbnails/${filename}.${ext}`
        : `${base}/images/collections/${collection}/${filename}.${ext}`;
  return { src, width: w, height: h, id: filename };
};

/** Shorthand for thumbnail version of a collection image */
export const img_thumb = (
  collection: string,
  filename: string,
  ext: "jpg" | "png" = "jpg"
): PhotoAsset => img_new(collection, filename, 600, 400, ext, true);
