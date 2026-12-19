import PageShell from "@/components/PageShell";
import MasonryGrid from "@/components/gallery/MasonryGrid";
import { getImagesFromSubfolder } from "@/lib/images";

export const metadata = { title: "Graduation Groups" };
export const revalidate = 300;

export default async function Page() {
  const images = await getImagesFromSubfolder("graduation/groups");
  return (
    <PageShell>
      <MasonryGrid images={images} layout="groups" />
    </PageShell>
  );
}
