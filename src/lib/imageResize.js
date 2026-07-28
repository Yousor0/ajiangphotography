// Builds thumbnail URLs against an AWS Serverless Image Handler deployment
// (https://aws.amazon.com/solutions/implementations/serverless-image-handler/),
// which resizes/re-encodes originals from S3 on request and caches the result
// at the CloudFront edge. See README "Image Resizing (Thumbnails)" for setup.
const RESIZE_BASE = import.meta.env.VITE_IMAGE_RESIZE_URL;
const BUCKET = import.meta.env.VITE_S3_BUCKET_NAME;

// Returns null (caller should fall back to the full-resolution URL) until
// both env vars are configured, so the grid keeps working before the
// resizing stack is deployed.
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

// btoa() only handles Latin1, and raw base64 can contain "+"/"/" which break
// a URL path segment — encode as UTF-8 first, then swap in the URL-safe
// alphabet the image handler's decoder also accepts.
function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_");
}
