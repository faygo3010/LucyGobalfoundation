"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { enquiryTypes, siteConfig, type EnquiryTypeValue } from "@/lib/site-config";
import { sendEnquiry, type EnquiryState } from "@/app/actions/send-quote";
import { Arrow, Check } from "@/components/ui-bits";

const field =
  "mt-2 w-full rounded-xl border border-hairline-strong bg-paper px-4 py-3 text-[15px] text-ink outline-none transition-colors duration-200 placeholder:text-ink/65 focus:border-signal [&>option]:bg-paper";
const label = "label-caps text-ink/75";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="btn group mt-7 inline-flex items-center gap-2.5 bg-signal px-7 py-3.5 text-sm font-semibold text-snow hover:bg-[#8f3918] disabled:opacity-60"
    >
      {pending ? "Sending..." : "Send message"}
      <Arrow className="transition-transform duration-200 group-hover:translate-x-0.5" />
    </button>
  );
}

export default function EnquiryForm({
  defaultType = "",
}: {
  defaultType?: EnquiryTypeValue | "";
}) {
  const [state, action] = useActionState<EnquiryState, FormData>(sendEnquiry, {
    status: "idle",
  });

  if (state.status === "success") {
    return (
      <div className="card flex flex-col items-start p-10 sm:p-12">
        <span className="flex size-12 items-center justify-center rounded-full bg-signal/10">
          <Check className="mt-0 size-6" />
        </span>
        <h3 className="font-display mt-6 text-3xl text-ink">Thank you</h3>
        <p className="mt-3 max-w-sm text-pretty text-[15px] leading-relaxed text-ink/80">
          Your message has reached us. {siteConfig.replyTime}
        </p>
        <p className="mt-4 text-[14px] text-ink/75">
          Need us sooner? Call{" "}
          <a className="font-semibold text-signal" href={siteConfig.phoneHref}>
            {siteConfig.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      {/* key re-initialises the select when ?type= changes */}
      <form key={defaultType} action={action} className="p-8 sm:p-10">
        <h2 className="font-display text-3xl text-ink">Send us a message</h2>
        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={label}>
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Ama Mensah"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="email" className={label}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="ama@example.com"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="phone" className={label}>
              Phone (optional)
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+233 00 000 0000"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="type" className={label}>
              I would like to
            </label>
            <select
              id="type"
              name="type"
              defaultValue={defaultType || "general"}
              className={field}
            >
              {enquiryTypes.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className={label}>
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Tell us how you would like to help, or what you would like to know."
              className={field}
            />
          </div>
        </div>

        {/* Honeypot, hidden from people and screen readers alike. */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {state.status === "error" && state.message && (
          <p
            role="alert"
            className="mt-6 rounded-xl border border-destructive/50 bg-paper px-4 py-3 text-[14px] leading-relaxed text-ink"
          >
            {state.message}
          </p>
        )}

        <SubmitButton />

        <p className="mt-5 text-[13px] leading-relaxed text-ink/70">
          We use these details only to reply to you. We never sell or share
          them for marketing. See our{" "}
          <Link
            href="/privacy"
            className="underline underline-offset-4 transition-colors duration-200 hover:text-ink"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </form>
    </div>
  );
}
