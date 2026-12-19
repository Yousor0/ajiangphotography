import PageShell from "@/components/PageShell";
import MasonryGrid from "@/components/gallery/MasonryGrid";
import { getImagesFromFolder } from "@/lib/images";

export const metadata = { title: "Travel" };
export const revalidate = 300;

export default async function Page() {
  const images = await getImagesFromFolder("travel");
  return (
    <PageShell>
      <MasonryGrid images={images} />
    </PageShell>
  );
}
