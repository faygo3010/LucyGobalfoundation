import Image from "next/image";
import type { InclusionBandData } from "@/lib/site-config";
import Reveal from "@/components/Reveal";
import { ArrowLink, Eyebrow, Leaf } from "@/components/ui-bits";

/** Wide photo + text band for a programme the homepage gives extra room. */
export default function InclusionBand({
  band,
  flip = false,
}: {
  band: InclusionBandData;
  flip?: boolean;
}) {
  return (
    <section
      id={band.slug}
      className="scroll-mt-28 px-4 pt-24 sm:px-6 lg:px-8 lg:pt-32"
    >
      <Reveal className="mx-auto max-w-6xl">
        <div className="card grid overflow-hidden lg:grid-cols-12">
          <div
            className={`relative min-h-80 lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
          >
            <Image
              src={band.image}
              alt={band.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-5">
            <Eyebrow>{band.eyebrow}</Eyebrow>
            <h2 className="font-display mt-5 text-balance text-4xl leading-[1.05] text-ink sm:text-5xl">
              {band.headline}
            </h2>
            <p className="mt-5 text-pretty text-[16px] leading-relaxed text-ink/80">
              {band.body}
            </p>
            <ul className="mt-6 grid gap-2.5">
              {band.points.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink/80"
                >
                  <Leaf className="mt-1 size-4 shrink-0 text-signal" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ArrowLink href={`/programmes#${band.programme}`} tone="outline">
                About this programme
              </ArrowLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
