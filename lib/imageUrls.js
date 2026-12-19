// Public image URLs on Cloudflare R2.
// Each photo has exactly two WebP derivatives next to each other:
//   <key>-grid.webp  (800px wide, for the masonry grid)
//   <key>-full.webp  (2400px wide or the source width, for the lightbox)
// <key> is the original S3 key without its extension, e.g. "graduation/solos/IMG_0001".

export const IMG_BASE = (process.env.NEXT_PUBLIC_IMG_BASE ?? "").replace(
  /\/+$/,
  "",
);

// Tolerates keys that still carry the original extension (old manifest shape).
export function normalizeKey(key) {
  return String(key ?? "")
    .replace(/^\/+/, "")
    .replace(/\.(jpe?g|png|webp|heic|tiff?)$/i, "");
}

function encodeKey(key) {
  return normalizeKey(key).split("/").map(encodeURIComponent).join("/");
}

export function gridUrl(key) {
  return `${IMG_BASE}/${encodeKey(key)}-grid.webp`;
}

export function fullUrl(key) {
  return `${IMG_BASE}/${encodeKey(key)}-full.webp`;
}

// Portrait used on the About and Contact pages. The old travel/ folder was
// folded into people/colorado/ during the R2 migration.
export const PROFILE_PHOTO_KEY = "people/colorado/DSC02288";
