import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Shared admin styles: same tokens as the public site, plainer layout.
export const field =
  "mt-2 w-full rounded-xl border border-hairline-strong bg-paper px-3 py-2.5 text-[14px] text-ink outline-none transition-colors duration-150 placeholder:text-ink/65 focus:border-signal [&>option]:bg-paper";
export const label = "label-caps block text-ink/75";

export function Field({
  name,
  title,
  hint,
  className,
  ...props
}: {
  name: string;
  title: string;
  hint?: string;
  className?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={cn("block", className)}>
      <span className={label}>{title}</span>
      <input name={name} className={field} {...props} />
      {hint && <span className="mt-1.5 block text-[12px] text-ink/70">{hint}</span>}
    </label>
  );
}

export function TextArea({
  name,
  title,
  hint,
  className,
  ...props
}: {
  name: string;
  title: string;
  hint?: string;
  className?: string;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className={cn("block", className)}>
      <span className={label}>{title}</span>
      <textarea name={name} className={field} {...props} />
      {hint && <span className="mt-1.5 block text-[12px] text-ink/70">{hint}</span>}
    </label>
  );
}

export function Button({
  children,
  tone = "primary",
  className,
  ...props
}: {
  children: ReactNode;
  tone?: "primary" | "quiet" | "danger";
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const tones = {
    primary: "bg-signal text-snow hover:bg-[#8f3918]",
    quiet: "border border-hairline-strong text-ink/85 hover:border-signal hover:text-ink",
    danger: "border border-destructive/60 text-ink/85 hover:bg-destructive/10",
  };
  return (
    <button
      className={cn(
        "label-caps inline-flex items-center justify-center rounded-full px-5 py-2.5 transition-colors duration-150 disabled:opacity-50",
        tones[tone],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Panel({ title, children, actions }: { title?: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="rounded-3xl border border-hairline bg-chalk p-5 shadow-[var(--shadow-soft)] sm:p-7">
      {(title || actions) && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          {title && <h2 className="font-display text-2xl text-ink">{title}</h2>}
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

/** "Saved" or an error, from the ?saved / ?error the actions redirect with. */
export function Notice({
  saved,
  error,
  message = "Saved. The live site is updated.",
}: {
  saved?: string;
  error?: string;
  message?: string;
}) {
  if (error) {
    return (
      <p role="alert" className="rounded-xl border border-destructive/60 bg-destructive/10 px-4 py-3 text-[14px] text-ink">
        {error}
      </p>
    );
  }
  if (saved) {
    return (
      <p role="status" className="rounded-xl border border-forest/50 bg-forest/10 px-4 py-3 text-[14px] text-ink">
        {message}
      </p>
    );
  }
  return null;
}

export type AdminSearchParams = Promise<{ saved?: string; error?: string; status?: string }>;
