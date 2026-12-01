const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Full-size collection image: /images/collections/{collection}/{file}.jpg */
export const collectionImage = (collection: string, file: string, ext: "jpg" | "png" = "jpg") =>
  `${BASE}/images/collections/${collection}/${file}.${ext}`;

/** 600px thumbnail: /images/collections/{collection}/thumbnails/{file}.jpg */
export const collectionThumb = (collection: string, file: string, ext: "jpg" | "png" = "jpg") =>
  `${BASE}/images/collections/${collection}/thumbnails/${file}.${ext}`;

/** Hero/portrait image: /images/hero/{file}.jpg */
export const heroImage = (file: string, ext: "jpg" | "png" = "jpg") =>
  `${BASE}/images/hero/${file}.${ext}`;
