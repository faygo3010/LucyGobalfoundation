import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * The mark: a sun rising over an open doorway, drawn as a terracotta disc
 * with a gold sun and short rays, in the spirit of Adinkra circles.
 */
export function LogoMark({
  size = 32,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      aria-hidden="true"
      className={className}
    >
      <circle cx="20" cy="20" r="20" fill="#a8441f" />
      {/* rays */}
      <g stroke="#e2a93b" strokeWidth="2" strokeLinecap="round">
        <line x1="20" y1="5" x2="20" y2="9" />
        <line x1="8.5" y1="10" x2="11.3" y2="12.8" />
        <line x1="31.5" y1="10" x2="28.7" y2="12.8" />
        <line x1="4.5" y1="20" x2="8.5" y2="20" />
        <line x1="35.5" y1="20" x2="31.5" y2="20" />
      </g>
      {/* the sun */}
      <path d="M12 26a8 8 0 0 1 16 0z" fill="#e2a93b" />
      {/* the open door */}
      <path d="M16 35V28.5a4 4 0 0 1 8 0V35z" fill="#fbf7ef" />
    </svg>
  );
}

/** Mark beside the wordmark, set in Fraunces. */
export default function Logo({
  size = 32,
  textClassName,
}: {
  size?: number;
  textClassName?: string;
}) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2.5">
      <LogoMark size={size} className="shrink-0" />
      <span
        className={cn(
          "font-display min-w-0 overflow-hidden leading-[1.15]",
          textClassName,
        )}
      >
        <span className="block whitespace-nowrap">
          {siteConfig.wordmark[0]}
        </span>
        <span className="block whitespace-nowrap text-[0.62em] font-medium uppercase tracking-[0.14em] opacity-75">
          {siteConfig.wordmark[1]}
        </span>
      </span>
    </span>
  );
}
