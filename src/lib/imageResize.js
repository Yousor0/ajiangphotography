const RESIZE_BASE = import.meta.env.VITE_IMAGE_RESIZE_URL;
const BUCKET = import.meta.env.VITE_S3_BUCKET_NAME;

export function getThumbnailUrl(key, { width = 640, quality = 75 } = {}) {
  if (!RESIZE_BASE || !BUCKET || !key) return null;

  const request = {
    bucket: BUCKET,
    key,
    edits: {
      resize: { width, fit: "inside" },
      webp: { quality },
    },
  };

  return `${RESIZE_BASE}/${toBase64Url(JSON.stringify(request))}`;
}

function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_");
}
