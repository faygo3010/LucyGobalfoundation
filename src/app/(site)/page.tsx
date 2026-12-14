import type { Metadata } from "next";
import {
  siteConfig,
  focusAreas,
  waysToHelp,
  commitments,
  inclusionBands,
} from "@/lib/site-config";
import { getContent } from "@/lib/content";
import HeroPhoto from "@/components/HeroPhoto";
import AppealSection from "@/components/AppealSection";
import FocusCard from "@/components/FocusCard";
import PhotoTile from "@/components/PhotoTile";
import Reveal from "@/components/Reveal";
import { Arrow, ArrowLink, Eyebrow, Leaf } from "@/components/ui-bits";
import Link from "next/link";
import InclusionBand from "@/components/InclusionBand";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const { appeal, gallery } = await getContent();

  return (
    <>
      <HeroPhoto />

      {/* Mission */}
      <section className="px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <Reveal className="mx-auto max-w-4xl text-center">
          <Eyebrow className="justify-center">Our mission</Eyebrow>
          <p className="font-display mt-6 text-balance text-3xl leading-[1.25] text-ink sm:text-4xl">
            We believe every child, every woman and every community in Ghana has
            the strength to build a better future. Our job is to help open the
            doors.
          </p>
          <div className="mt-8">
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-signal"
            >
              About the foundation
              <Arrow className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Focus areas */}
      <section className="bg-paper-deep px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Where we focus</Eyebrow>
              <h2 className="font-display mt-5 max-w-xl text-balance text-4xl leading-[1.08] text-ink sm:text-5xl">
                Seven ways we work with communities
              </h2>
            </div>
            <ArrowLink href="/programmes" tone="outline">
              All programmes
            </ArrowLink>
          </Reveal>

          <Reveal
            className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12"
            stagger
          >
            {focusAreas.map((area, i) => (
              <div
                key={area.slug}
                data-reveal-item
                className={
                  i < 3
                    ? "md:col-span-6 lg:col-span-4"
                    : "md:col-span-6 lg:col-span-3"
                }
              >
                <FocusCard
                  area={area}
                  sizes={
                    i < 3
                      ? "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  }
                />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* No one left behind: disability inclusion and older people */}
      {inclusionBands.map((band, i) => (
        <InclusionBand key={band.slug} band={band} flip={i % 2 === 1} />
      ))}

      {/* Current appeal */}
      <AppealSection appeal={appeal} />

      {/* Ways to help */}
      <section
        className={`px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32 ${appeal.active ? "" : "pt-24 lg:pt-32"}`}
      >
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Eyebrow>Ways to help</Eyebrow>
            <h2 className="font-display mt-5 max-w-xl text-balance text-4xl leading-[1.08] text-ink sm:text-5xl">
              There is a place for everyone
            </h2>
          </Reveal>

          <Reveal
            className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            stagger
          >
            {waysToHelp.map((w, i) => (
              <div
                key={w.title}
                data-reveal-item
                className="card flex flex-col p-7"
              >
                <span className="font-display text-3xl text-signal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-3 text-2xl text-ink">
                  {w.title}
                </h3>
                <p className="mt-3 text-pretty text-[15px] leading-relaxed text-ink/75">
                  {w.body}
                </p>
                {"external" in w && w.external ? (
                  <a
                    href={w.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-auto inline-flex items-center gap-2 pt-6 text-[13px] font-semibold text-signal"
                  >
                    {w.cta}
                    <Arrow className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                ) : (
                  <Link
                    href={w.href}
                    className="group mt-auto inline-flex items-center gap-2 pt-6 text-[13px] font-semibold text-signal"
                  >
                    {w.cta}
                    <Arrow className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                )}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Commitments */}
      <section className="bg-paper-deep px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Eyebrow>Our commitments</Eyebrow>
            <h2 className="font-display mt-5 max-w-xl text-balance text-4xl leading-[1.08] text-ink sm:text-5xl">
              How we promise to work
            </h2>
          </Reveal>

          <Reveal
            className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2"
            stagger
          >
            {commitments.map((c) => (
              <div key={c.title} data-reveal-item className="flex gap-4">
                <span className="mt-1.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-forest text-glow">
                  <Leaf className="size-4" />
                </span>
                <div>
                  <h3 className="font-display text-2xl text-ink">{c.title}</h3>
                  <p className="mt-2 max-w-md text-pretty text-[15px] leading-relaxed text-ink/75">
                    {c.body}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Gallery strip */}
      {gallery.length > 0 && (
        <section className="px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-6xl">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow>Gallery</Eyebrow>
                <h2 className="font-display mt-5 max-w-xl text-balance text-4xl leading-[1.08] text-ink sm:text-5xl">
                  Stories from the field
                </h2>
              </div>
              <ArrowLink href="/gallery" tone="outline">
                See the gallery
              </ArrowLink>
            </Reveal>

            <Reveal
              className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
              stagger
            >
              {gallery.slice(0, 4).map((item) => (
                <div key={item.slug} data-reveal-item className="h-full">
                  <PhotoTile
                    item={item}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* Closing CTA */}
      <section className="px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <Reveal className="mx-auto max-w-6xl">
          <div className="card-night relative overflow-hidden px-8 py-20 text-center sm:px-14 sm:py-24">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(70%_120%_at_50%_0%,rgba(226,169,59,0.22),transparent_60%)]"
            />
            <div className="relative">
              <Eyebrow tone="dark" className="justify-center">
                Join us
              </Eyebrow>
              <h2 className="font-display mx-auto mt-6 max-w-2xl text-balance text-4xl leading-[1.08] text-snow sm:text-6xl">
                Help us open more doors
              </h2>
              <p className="mx-auto mt-6 max-w-md text-pretty text-base leading-relaxed text-snow/85">
                Give, volunteer or partner with us. However you choose to help,
                we would love to hear from you.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <ArrowLink href="/get-involved?type=donation" tone="gold">
                  Donate
                </ArrowLink>
                <ArrowLink
                  href="/get-involved?type=volunteering"
                  tone="outline-dark"
                >
                  Volunteer
                </ArrowLink>
                <ArrowLink
                  href={siteConfig.whatsappHref}
                  tone="outline-dark"
                  external
                >
                  WhatsApp us
                </ArrowLink>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
