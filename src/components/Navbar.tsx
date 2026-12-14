"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import Logo from "@/components/Logo";
import { Arrow } from "@/components/ui-bits";

const DONATE_HREF = "/get-involved?type=donation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);

  // Lock the page behind the overlay while it's up.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // The overlay is mounted only while open; GSAP just staggers the links in.
  useGSAP(
    () => {
      if (!open || !overlay.current) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduced) return;

      gsap.fromTo(
        overlay.current.querySelectorAll("[data-nav-item]"),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.07,
          ease: "power3.out",
          delay: 0.05,
        },
      );
    },
    { dependencies: [open], scope: overlay },
  );

  return (
    <>
      {/* A cream pill, so it reads on the photo hero and on paper alike. */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
        <div className="pointer-events-auto flex w-full max-w-5xl items-center justify-between gap-4 rounded-full border border-hairline bg-paper/90 p-2 lg:grid lg:grid-cols-3 shadow-[0_10px_30px_-12px_rgba(42,29,20,0.35)] backdrop-blur-xl">
          <Link
            href="/"
            className="flex min-w-0 shrink items-center lg:justify-self-start"
            onClick={() => setOpen(false)}
            aria-label={`${siteConfig.name}, home`}
          >
            <Logo
              size={38}
              textClassName="text-[15px] sm:text-[17px] text-ink truncate"
            />
          </Link>

          <nav
            className="hidden items-center justify-center gap-6 lg:flex lg:justify-self-center"
            aria-label="Main"
          >
            {siteConfig.nav.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13px] font-medium text-ink/80 transition-colors duration-200 hover:text-signal"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 lg:justify-self-end">
            <Link
              href={DONATE_HREF}
              className="btn group hidden items-center gap-2 bg-signal py-2.5 pl-5 pr-4 text-[13px] font-semibold text-snow hover:bg-[#8f3918] sm:inline-flex"
            >
              Donate
              <Arrow className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="relative flex size-10 items-center justify-center rounded-full border border-hairline-strong lg:hidden"
            >
              <span
                className={cn(
                  "absolute h-0.5 w-4 rounded bg-ink transition-transform duration-300",
                  open ? "translate-y-0 rotate-45" : "-translate-y-1",
                )}
              />
              <span
                className={cn(
                  "absolute h-0.5 w-4 rounded bg-ink transition-transform duration-300",
                  open ? "translate-y-0 -rotate-45" : "translate-y-1",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-bleed overlay, mounted only while open */}
      {open && (
        <div
          ref={overlay}
          className="fixed inset-0 z-40 bg-paper/97 backdrop-blur-2xl lg:hidden"
        >
          <nav
            className="flex h-full flex-col justify-center gap-1 px-8"
            aria-label="Mobile"
          >
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-nav-item
                onClick={() => setOpen(false)}
                className="group border-b border-hairline py-4"
              >
                <span className="font-display text-4xl text-ink transition-colors duration-200 group-hover:text-signal">
                  {item.label}
                </span>
              </Link>
            ))}
            <Link
              href={DONATE_HREF}
              data-nav-item
              onClick={() => setOpen(false)}
              className="btn mt-8 inline-flex items-center justify-center bg-signal px-6 py-4 text-sm font-semibold text-snow"
            >
              Donate
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
