import { notFound } from "next/navigation";

import { categories } from "@/data/categories";
import { gallery } from "@/data/gallery";

import GallerySidebar from "@/components/gallery/GallerySidebar";
import GalleryHeader from "@/components/gallery/GalleryHeader";
import GalleryGrid from "@/components/gallery/GalleryGrid";

type Props = {
  params: Promise<{
    category: string;
  }>;
};

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: Props) {
  const { category } = await params;
  const found = categories.find((item) => item.slug === category);
  return { title: found ? `${found.name} | Shubham Bankoliya` : "Gallery" };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;

  // Find selected category
  const currentCategory = categories.find(
    (item) => item.slug === category
  );

  // If URL category doesn't exist
  if (!currentCategory) {
    notFound();
  }

  // Get images for selected category
  const images =
    gallery[currentCategory.slug as keyof typeof gallery] ?? [];

  return (
    <main className="min-h-screen bg-[var(--color-background)] px-6 pb-24 pt-28 text-[var(--color-foreground)] md:px-10 lg:px-16">

      <div className="mx-auto flex max-w-[1600px] flex-col gap-10 lg:flex-row lg:gap-14">

        {/* =========================
            LEFT SIDEBAR
        ========================= */}

        <GallerySidebar />

        {/* =========================
            RIGHT CONTENT
        ========================= */}

        <div className="min-w-0 flex-1">

          <GalleryHeader
            title={currentCategory.name}
            description={currentCategory.description}
            count={images.length}
          />

          <section className="pt-10">
            <GalleryGrid images={images} />

          </section>

        </div>

      </div>

    </main>
  );
}