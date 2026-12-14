import type { Metadata } from "next";
import Image from "next/image";
import { focusAreas } from "@/lib/site-config";
import Reveal from "@/components/Reveal";
import { ArrowLink, Check, FocusIcon, PageHeader } from "@/components/ui-bits";

export const metadata: Metadata = {
  title: "Our programmes",
  description:
    "Lucy Dzorgbenyiue Global Memorial Foundation's focus areas in Ghana: education, community health, women's livelihoods, youth skills, clean water, disability inclusion and care for older people.",
  alternates: { canonical: "/programmes" },
};

export default function ProgrammesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Programmes"
        title="Seven focus areas, shaped with communities"
        lede="Here is where we put our energy: the kinds of work we focus on, and how you can help each one along."
      />

      <section className="px-4 py-20 pb-28 sm:px-6 lg:px-8 lg:pb-36">
        {/* TO CONFIRM which programmes are active before launch. */}
        <div className="mx-auto grid max-w-6xl gap-10">
          {focusAreas.map((area, i) => (
            <Reveal key={area.slug}>
              <article
                id={area.slug}
                className="card scroll-mt-28 grid overflow-hidden md:grid-cols-12"
              >
                <div
                  className={`relative min-h-72 bg-forest md:col-span-5 ${i % 2 ? "md:order-2" : ""}`}
                >
                  {area.image ? (
                    <Image
                      src={area.image}
                      alt={area.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 42vw"
                      className="object-cover"
                    />
                  ) : (
                    // Fallback for a focus area without a photo.
                    <div
                      role="img"
                      aria-label={area.title}
                      className="flex h-full min-h-72 items-center justify-center bg-gradient-to-br from-forest to-[#17452f]"
                    >
                      <FocusIcon name={area.icon} className="size-24 text-glow" />
                    </div>
                  )}
                </div>
                <div className="p-8 sm:p-10 md:col-span-7">
                  <span className="flex size-11 items-center justify-center rounded-full bg-paper-deep text-signal">
                    <FocusIcon name={area.icon} className="size-6" />
                  </span>
                  <h2 className="font-display mt-5 text-3xl text-ink sm:text-4xl">
                    {area.title}
                  </h2>
                  <p className="mt-3 text-pretty text-[17px] leading-relaxed text-ink/80">
                    {area.lede}
                  </p>
                  <p className="mt-4 text-pretty text-[15px] leading-relaxed text-ink/75">
                    {area.description}
                  </p>
                  <p className="label-caps mt-7 text-ink/70">What this can include</p>
                  <ul className="mt-3 grid gap-2.5">
                    {area.activities.map((a) => (
                      <li
                        key={a}
                        className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink/80"
                      >
                        <Check />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal className="mt-6 flex flex-wrap items-center justify-between gap-6 border-t border-hairline pt-10">
            <p className="font-display max-w-md text-balance text-2xl text-ink">
              Help us keep these doors open.
            </p>
            <ArrowLink href="/get-involved?type=donation">Donate</ArrowLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
