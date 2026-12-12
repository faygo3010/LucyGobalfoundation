import Image from "next/image";
import type { GalleryItem } from "@/lib/site-config";

/** One gallery photo with its caption. */
export default function PhotoTile({
  item,
  sizes,
  priority = false,
}: {
  item: GalleryItem;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <figure className="card group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/5] overflow-hidden bg-paper-deep">
        <Image
          src={item.image}
          alt={item.alt || item.title}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <figcaption className="p-5">
        <p className="font-display text-xl leading-tight text-ink">{item.title}</p>
        {item.location && (
          <p className="label-caps mt-1.5 text-signal">{item.location}</p>
        )}
        <p className="mt-2 text-pretty text-[14px] leading-relaxed text-ink/75">
          {item.summary}
        </p>
      </figcaption>
    </figure>
  );
}
