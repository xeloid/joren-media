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

const BASE_URL = "/" || import.meta.env.BASE_URL;

/** Local image helper — generates absolute path from /public/images/collections/ */
export const img_new = (
  collection: string,
  filename: string,
  w: number,
  h: number,
  ext: "jpg" | "png" = "jpg"
): PhotoAsset => ({
  src: `${BASE_URL.replace(/\/$/, "")}/images/collections/${collection}/${filename}.${ext}`,
  width: w,
  height: h,
  id: filename,
});
