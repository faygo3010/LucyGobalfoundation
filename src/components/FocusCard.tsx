import Image from "next/image";
import Link from "next/link";
import type { FocusArea } from "@/lib/site-config";
import { Arrow, FocusIcon } from "@/components/ui-bits";

/** A photo card for one focus area. No photo yet = a colour panel + icon. */
export default function FocusCard({
  area,
  sizes,
  tall = false,
}: {
  area: FocusArea;
  sizes: string;
  tall?: boolean;
}) {
  return (
    <Link
      href={`/programmes#${area.slug}`}
      className="card group relative flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-[var(--shadow-lift)]"
    >
      <div
        className={`relative overflow-hidden bg-forest ${tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}
      >
        {area.image ? (
          <Image
            src={area.image}
            alt={area.alt}
            fill
            sizes={sizes}
            className="object-cover object-[50%_25%] transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          // VISUALS-PENDING: replace this panel with the clean-water photo.
          <div
            role="img"
            aria-label="Clean water, illustrated with a water drop"
            className="flex h-full items-center justify-center bg-gradient-to-br from-forest to-[#17452f]"
          >
            <FocusIcon name={area.icon} className="size-20 text-glow" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl leading-tight text-ink">
          {area.title}
        </h3>
        <p className="mt-2 text-pretty text-[15px] leading-relaxed text-ink/75">
          {area.lede}
        </p>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[13px] font-semibold text-signal">
          Learn more
          <Arrow className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
