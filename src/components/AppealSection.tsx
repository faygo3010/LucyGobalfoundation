import Image from "next/image";
import type { Appeal } from "@/lib/content";
import Reveal from "@/components/Reveal";
import { ArrowLink, Eyebrow, Leaf } from "@/components/ui-bits";

/** Homepage box for the current appeal. Renders nothing when switched off. */
export default function AppealSection({ appeal }: { appeal: Appeal }) {
  if (!appeal.active) return null;

  return (
    <section id="appeal" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <Reveal className="mx-auto max-w-6xl">
        <div className="card-forest relative overflow-hidden p-8 sm:p-12">
          <Image
            src="/images/classroom.jpg"
            alt=""
            fill
            sizes="(max-width: 1152px) 100vw, 1152px"
            className="object-cover opacity-20 mix-blend-luminosity"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-forest via-forest/85 to-forest/60"
          />
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 size-80 rounded-full bg-glow/15 blur-3xl"
          />
          <div className="relative grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow tone="dark">{appeal.label}</Eyebrow>
              <h2 className="font-display mt-5 text-balance text-4xl leading-[1.05] text-snow sm:text-5xl">
                {appeal.headline}
              </h2>
              <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-snow/90">
                {appeal.summary}
              </p>
              {appeal.target && (
                <p className="mt-6 text-sm text-snow/85">
                  <span className="label-caps mr-2 text-[#f4cf7d]">Target</span>
                  {appeal.target}
                </p>
              )}
              <div className="mt-9 flex flex-wrap gap-3">
                <ArrowLink href="/get-involved?type=donation" tone="gold">
                  Give to this appeal
                </ArrowLink>
                <ArrowLink href="/programmes#education" tone="outline-dark">
                  About education
                </ArrowLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="label-caps text-[#f4cf7d]">What your gift can provide</p>
              <ul className="mt-5 grid gap-3">
                {appeal.gifts.map((g) => (
                  <li
                    key={g.item}
                    className="flex items-start gap-3 rounded-2xl bg-night/25 px-5 py-4"
                  >
                    <Leaf className="mt-1.5 text-glow" />
                    <span className="text-[15px] leading-relaxed text-snow">
                      {g.item}
                      <span className="mt-0.5 block text-[13px] text-glow">
                        {g.amount}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              {appeal.terms && (
                <p className="mt-5 text-[13px] leading-relaxed text-snow/80">
                  {appeal.terms}
                </p>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
