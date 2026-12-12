"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger [data-reveal-item] descendants instead of the wrapper. */
  stagger?: boolean;
  delay?: number;
  as?: ElementType;
};

/**
 * Scroll-entry reveal: a gentle fade-up with a touch of blur, power3.out.
 * Transform, opacity and filter only, so nothing triggers layout.
 */
export default function Reveal({
  children,
  className,
  stagger = false,
  delay = 0,
  as: Tag = "div",
}: RevealProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Anyone who asked for less motion gets the end state, immediately.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(stagger ? "[data-reveal-item]" : scope.current, {
          opacity: 1,
          y: 0,
          filter: "none",
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = stagger
          ? scope.current?.querySelectorAll("[data-reveal-item]")
          : scope.current;
        if (!targets) return;

        gsap.fromTo(
          targets,
          { y: 28, opacity: 0, filter: "blur(6px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.9,
            delay,
            ease: "power3.out",
            stagger: stagger ? 0.09 : 0,
            clearProps: "filter",
            scrollTrigger: {
              trigger: scope.current,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <Tag ref={scope} className={className}>
      {children}
    </Tag>
  );
}
