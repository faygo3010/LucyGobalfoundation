import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import PhotoTile from "@/components/PhotoTile";
import Reveal from "@/components/Reveal";
import { ArrowLink, PageHeader } from "@/components/ui-bits";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos and stories from the field: Lucy Dzorgbenyiue Global Memorial Foundation's work with children, women and communities across Ghana.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const { gallery } = await getContent();

  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Stories from the field"
        lede="Moments from the communities we work with. Some images are illustrative."
      />

      <section className="px-4 py-20 pb-28 sm:px-6 lg:px-8 lg:pb-36">
        <div className="mx-auto max-w-6xl">
          {gallery.length === 0 ? (
            <p className="text-ink/75">New photos and stories are coming soon.</p>
          ) : (
            <Reveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger>
              {gallery.map((item, i) => (
                <div key={item.slug} data-reveal-item className="h-full">
                  <PhotoTile
                    item={item}
                    priority={i < 3}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              ))}
            </Reveal>
          )}

          <Reveal className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-hairline pt-10">
            <p className="font-display max-w-md text-balance text-2xl text-ink">
              Every photo is a person. Help us write the next story.
            </p>
            <ArrowLink href="/get-involved">Get involved</ArrowLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
