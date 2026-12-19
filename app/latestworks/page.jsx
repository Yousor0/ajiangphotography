import PageShell from "@/components/PageShell";
import MasonryGrid from "@/components/gallery/MasonryGrid";
import { getAllImages } from "@/lib/images";

export const metadata = { title: "Latest Works" };
export const revalidate = 300;

export default async function Page() {
  const images = await getAllImages(["home-carousel", "misc", "graphics"]);
  return (
    <PageShell>
      <MasonryGrid images={images} />
    </PageShell>
  );
}
