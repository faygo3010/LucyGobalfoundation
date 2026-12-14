import type { Metadata } from "next";
import Image from "next/image";
import { about, siteConfig } from "@/lib/site-config";
import Reveal from "@/components/Reveal";
import { ArrowLink, Eyebrow, PageHeader } from "@/components/ui-bits";

export const metadata: Metadata = {
  title: "About us",
  description: `The mission, vision and values of ${siteConfig.name}, a non-profit supporting children, women and communities across Ghana.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Opening doors, hand in hand with communities"
        lede="Lucy Dzorgbenyiue Global Memorial Foundation is a non-profit working across Ghana on education, community health, women's livelihoods, youth skills, clean water, disability inclusion and care for older people."
      />

      {/* Mission & vision */}
      <section className="px-4 py-24 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="grid gap-6">
              <div className="card p-8 sm:p-10">
                <Eyebrow>Our mission</Eyebrow>
                {/* TO CONFIRM: mission wording */}
                <p className="font-display mt-4 text-pretty text-2xl leading-snug text-ink sm:text-3xl">
                  {about.mission}
                </p>
              </div>
              <div className="card-forest p-8 sm:p-10">
                <Eyebrow tone="dark">Our vision</Eyebrow>
                {/* TO CONFIRM: vision wording */}
                <p className="font-display mt-4 text-pretty text-2xl leading-snug text-snow sm:text-3xl">
                  {about.vision}
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <div className="card relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/girl.jpg"
                alt="A smiling schoolgirl holding her exercise books in warm golden light"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-paper-deep px-4 py-24 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Eyebrow>Our values</Eyebrow>
            <h2 className="font-display mt-5 max-w-xl text-balance text-4xl leading-[1.08] text-ink sm:text-5xl">
              What guides our work
            </h2>
          </Reveal>
          <Reveal className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger>
            {about.values.map((v) => (
              <div key={v.title} data-reveal-item className="card p-7">
                <h3 className="font-display text-2xl text-ink">{v.title}</h3>
                <p className="mt-3 text-pretty text-[15px] leading-relaxed text-ink/75">
                  {v.body}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Story & team */}
      <section className="px-4 py-24 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full p-8 sm:p-10">
              <Eyebrow>Our story</Eyebrow>
              {/* TO CONFIRM: how and when the foundation began, and who started it. */}
              <p className="mt-5 text-pretty text-[16px] leading-relaxed text-ink/80">
                {about.storyPlaceholder}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card h-full p-8 sm:p-10">
              <Eyebrow>Our team</Eyebrow>
              {/* TO CONFIRM: trustees and team, with names, roles and consent. */}
              <p className="mt-5 text-pretty text-[16px] leading-relaxed text-ink/80">
                {about.teamPlaceholder}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mx-auto mt-16 flex max-w-6xl flex-wrap items-center justify-between gap-6 border-t border-hairline pt-10">
          <p className="font-display max-w-md text-balance text-2xl text-ink">
            Want to be part of the story?
          </p>
          <div className="flex flex-wrap gap-3">
            <ArrowLink href="/get-involved?type=donation">Donate</ArrowLink>
            <ArrowLink href="/get-involved" tone="outline">
              Get involved
            </ArrowLink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
