import "server-only";
import { IMG_BASE, normalizeKey } from "./imageUrls";

// Re-fetch the manifest at most every 5 minutes so new uploads appear without a redeploy.
const REVALIDATE_SECONDS = 300;

async function fetchManifest() {
  if (!IMG_BASE) {
    console.warn("NEXT_PUBLIC_IMG_BASE is not set; galleries will be empty.");
    return {};
  }
  try {
    const res = await fetch(`${IMG_BASE}/manifest.json`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) throw new Error(`manifest.json returned ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("Could not load image manifest:", err);
    return {};
  }
}

// Keys may be several folders deep and contain spaces or "&", e.g.
// "graduation/solos/2024-11-17 - Jen & Cathy/graduation-solo-jen-cathy-001"; URLs encode each segment.
// Shape passed to client components. Width/height come from the full variant
// and let the grid reserve space before the image loads.
function toImage(item) {
  return {
    key: normalizeKey(item.key),
    width: Number(item.width) || null,
    height: Number(item.height) || null,
    lastModified: item.lastModified ?? null,
  };
}

const byNewest = (a, b) =>
  new Date(b.lastModified ?? 0) - new Date(a.lastModified ?? 0);

export async function getImagesFromFolder(folder) {
  const manifest = await fetchManifest();
  return (manifest[folder] ?? []).map(toImage);
}

export async function getImagesFromSubfolder(subfolder) {
  const manifest = await fetchManifest();
  const folder = subfolder.split("/")[0];
  return (manifest[folder] ?? [])
    .map(toImage)
    .filter((img) => img.key.startsWith(subfolder + "/"))
    .sort(byNewest);
}

export async function getAllImages(excludeFolders = []) {
  const manifest = await fetchManifest();
  const all = [];
  for (const [folder, items] of Object.entries(manifest)) {
    if (excludeFolders.includes(folder)) continue;
    for (const item of items) all.push(toImage(item));
  }
  return all.sort(byNewest);
}
