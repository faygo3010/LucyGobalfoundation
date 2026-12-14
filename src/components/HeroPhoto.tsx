"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { siteConfig } from "@/lib/site-config";
import { ArrowLink, Eyebrow } from "@/components/ui-bits";

gsap.registerPlugin(useGSAP);

/**
 * Full-viewport photo hero. A dark gradient rises from the bottom so the
 * headline reads on any photo; the photo drifts in a slow Ken Burns scale
 * and the copy fades up. Reduced motion gets the still.
 */
export default function HeroPhoto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-hero-photo]",
          { scale: 1.12 },
          { scale: 1, duration: 14, ease: "power1.out" },
        );
        gsap.from("[data-hero-in]", {
          y: 32,
          opacity: 0,
          filter: "blur(6px)",
          duration: 1.1,
          stagger: 0.14,
          delay: 0.25,
          ease: "power3.out",
          clearProps: "filter",
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-night"
    >
      <div data-hero-photo className="absolute inset-0 will-change-transform">
        <Image
          src="/images/shea.jpg"
          alt="Women of a cooperative laughing together as they process shea butter in golden evening light on red earth"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_35%]"
        />
      </div>

      {/* Night gradient from the bottom for the headline, and a light
          scrim at the top so the navbar and photo sit together. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-night/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-night/35 to-transparent"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-14 pt-40 sm:px-6 sm:pb-20 lg:px-8">
        <div data-hero-in>
          <Eyebrow tone="dark">Non-profit &middot; Ghana</Eyebrow>
        </div>
        <h1
          data-hero-in
          className="font-display mt-5 max-w-3xl text-balance text-[2.6rem] leading-[1.04] text-snow sm:text-6xl lg:text-7xl"
        >
          {siteConfig.tagline}
        </h1>
        <p
          data-hero-in
          className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-snow/90 sm:text-lg"
        >
          Lucy Dzorgbenyiue Global Memorial Foundation works alongside Ghanaian communities on
          education, health, women&apos;s livelihoods, youth skills and clean
          water.
        </p>
        <div data-hero-in className="mt-9 flex flex-wrap gap-3">
          <ArrowLink href="/get-involved?type=donation" tone="gold">
            Donate
          </ArrowLink>
          <ArrowLink href="/programmes" tone="outline-dark">
            Our programmes
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
