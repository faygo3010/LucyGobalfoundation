/* eslint-disable @next/next/no-img-element -- admin thumbnails, any source */
import { readStoredContent } from "@/lib/content";
import { gallery as defaultGallery, type GalleryItem } from "@/lib/site-config";
import { MAX_UPLOAD_MB } from "@/lib/uploads";
import { moveGalleryItem, removeGalleryItem, saveGalleryItem } from "@/app/admin/actions";
import ConfirmButton from "@/components/admin/ConfirmButton";
import { Button, Field, Notice, Panel, TextArea, type AdminSearchParams } from "@/components/admin/ui";

function GalleryForm({ item }: { item?: GalleryItem }) {
  return (
    <form action={saveGalleryItem} className="grid gap-5">
      <input type="hidden" name="originalSlug" value={item?.slug ?? ""} />
      <input type="hidden" name="existingImage" value={item?.image ?? ""} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="title" title="Title" defaultValue={item?.title} required />
        <Field name="location" title="Place (optional)" defaultValue={item?.location} placeholder="Northern Region" />
      </div>
      <TextArea
        name="summary"
        title="Caption"
        rows={3}
        defaultValue={item?.summary}
        placeholder="What is happening in the photo, in a sentence or two."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextArea
          name="alt"
          title="Describe the photo (for screen readers)"
          rows={3}
          defaultValue={item?.alt}
          hint="e.g. Two women stirring a large pot of shea butter."
        />
        <Field
          name="image"
          title={item?.image ? "Replace photo" : "Photo"}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          hint={`JPG, PNG or WebP, under ${MAX_UPLOAD_MB}MB. Only upload photos you have permission to share, especially of children.`}
        />
      </div>
      <div>
        <Button type="submit">{item ? "Save changes" : "Add to gallery"}</Button>
      </div>
    </form>
  );
}

export default async function GalleryAdminPage({ searchParams }: { searchParams: AdminSearchParams }) {
  const { saved, error } = await searchParams;
  const stored = await readStoredContent();
  const list = stored.gallery ?? defaultGallery;

  return (
    <>
      <h1 className="font-display text-4xl text-ink">Gallery</h1>
      <Notice saved={saved} error={error} />

      <Panel title="Add a photo">
        <GalleryForm />
      </Panel>

      {list.map((item, i) => (
        <Panel
          key={item.slug}
          title={item.title}
          actions={
            <div className="flex flex-wrap gap-2">
              {i > 0 && (
                <form action={moveGalleryItem}>
                  <input type="hidden" name="slug" value={item.slug} />
                  <input type="hidden" name="dir" value="up" />
                  <Button tone="quiet" type="submit">Move up</Button>
                </form>
              )}
              {i < list.length - 1 && (
                <form action={moveGalleryItem}>
                  <input type="hidden" name="slug" value={item.slug} />
                  <input type="hidden" name="dir" value="down" />
                  <Button tone="quiet" type="submit">Move down</Button>
                </form>
              )}
              <form action={removeGalleryItem}>
                <input type="hidden" name="slug" value={item.slug} />
                <ConfirmButton question={`Remove "${item.title}" from the gallery?`}>Remove</ConfirmButton>
              </form>
            </div>
          }
        >
          {item.image && (
            <img
              src={item.image}
              alt={item.alt}
              className="mb-5 aspect-[4/3] w-full max-w-xs rounded-2xl border border-hairline object-cover"
            />
          )}
          <details>
            <summary className="label-caps cursor-pointer text-signal">Edit</summary>
            <div className="mt-5">
              <GalleryForm item={item} />
            </div>
          </details>
        </Panel>
      ))}
    </>
  );
}
