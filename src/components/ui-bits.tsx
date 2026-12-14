import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small arrow (→) for links and buttons. */
export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-4", className)}
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

/** Simple tick, for lists. */
export function Check({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("mt-1 size-4 shrink-0 text-signal", className)}
    >
      <path d="M3 8.5l3.2 3L13 4.5" />
    </svg>
  );
}

/** A small leaf, used as a quiet bullet. */
export function Leaf({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={cn("size-3.5 shrink-0", className)}
    >
      <path d="M13.5 2.5C7 2 2.5 5.5 2.5 10c0 1 .3 1.9.8 2.6C5 11 6.8 9.6 9 8.7 7 9.9 5.3 11.7 4.2 13.5c.7.4 1.5.6 2.3.6 4.4 0 7.5-4.5 7-11.6z" />
    </svg>
  );
}

export type IconName =
  | "book"
  | "heart"
  | "sprout"
  | "needle"
  | "drop"
  | "hand"
  | "home";

/** Line icons for the focus areas. */
export function FocusIcon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const paths: Record<IconName, ReactNode> = {
    book: (
      <>
        <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" />
        <path d="M4 19V5M9 7h6" />
      </>
    ),
    heart: (
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
    ),
    sprout: (
      <>
        <path d="M12 21v-9" />
        <path d="M12 12c0-4 3-6 7-6 0 4-3 6-7 6zM12 15c0-3-2.5-5-6-5 0 3 2.5 5 6 5z" />
      </>
    ),
    needle: (
      <>
        <path d="M5 19L19 5" />
        <ellipse
          cx="17.5"
          cy="6.5"
          rx="1"
          ry="2.6"
          transform="rotate(45 17.5 6.5)"
        />
        <path d="M5 19c2-3 4-3 5-6" />
      </>
    ),
    drop: <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />,
    hand: (
      <>
        <circle cx="12" cy="5" r="2" />
        <path d="M12 8v6M8 10l4 1 4-1M9 21l3-7 3 7" />
      </>
    ),
    home: (
      <>
        <path d="M4 11l8-7 8 7" />
        <path d="M6 10v10h12V10" />
        <path d="M12 17s-2.5-1.5-2.5-3a1.5 1.5 0 0 1 2.5-1 1.5 1.5 0 0 1 2.5 1c0 1.5-2.5 3-2.5 3z" />
      </>
    ),
  };
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-7", className)}
    >
      {paths[name]}
    </svg>
  );
}

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "label-caps inline-flex items-center gap-2",
        tone === "light" ? "text-signal" : "text-[#f4cf7d]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-px w-6",
          tone === "light" ? "bg-signal/60" : "bg-glow/70",
        )}
      />
      {children}
    </span>
  );
}

type Tone = "primary" | "gold" | "light" | "outline" | "outline-dark";

const TONES: Record<Tone, string> = {
  primary: "bg-signal text-snow hover:bg-[#8f3918]",
  gold: "bg-glow text-night hover:bg-[#edbb55]",
  light: "bg-chalk text-ink border border-hairline hover:bg-snow",
  outline:
    "border border-ink/35 text-ink hover:border-signal hover:text-signal shadow-none",
  "outline-dark":
    "border border-snow/45 text-snow hover:border-glow hover:text-glow shadow-none",
};

/** Pill call-to-action with a trailing arrow. */
export function ArrowLink({
  href,
  children,
  tone = "primary",
  className,
  external = false,
}: {
  href: string;
  children: ReactNode;
  tone?: Tone;
  className?: string;
  external?: boolean;
}) {
  const cls = cn(
    "btn group inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold",
    TONES[tone],
    className,
  );
  const inner = (
    <>
      {children}
      <Arrow className="transition-transform duration-200 group-hover:translate-x-0.5" />
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <section className="bg-paper-deep px-4 pb-16 pt-36 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="font-display mt-5 max-w-3xl text-balance text-5xl leading-[1.04] text-ink sm:text-6xl">
          {title}
        </h1>
        {lede && (
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink/75">
            {lede}
          </p>
        )}
      </div>
    </section>
  );
}
