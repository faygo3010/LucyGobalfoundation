import Link from "next/link";
import { siteConfig, focusAreas } from "@/lib/site-config";
import Logo from "@/components/Logo";

const linkClass = "transition-colors duration-200 hover:text-ink";

export default function Footer() {
  const socials = siteConfig.socials.filter((s) => s.href);
  return (
    <footer className="border-t border-hairline bg-paper-deep px-4 pb-10 pt-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo size={38} textClassName="text-2xl text-ink text-balance" />
            <p className="font-display mt-5 max-w-xs text-pretty text-lg leading-snug text-signal">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="label-caps text-ink/70">Programmes</p>
            <ul className="mt-5 space-y-3">
              {focusAreas.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/programmes#${a.slug}`}
                    className={`text-[14px] text-ink/75 ${linkClass}`}
                  >
                    {a.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="label-caps text-ink/70">Pages</p>
            <ul className="mt-5 space-y-3">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-[14px] text-ink/75 ${linkClass}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="label-caps text-ink/70">Get in touch</p>
            <ul className="mt-5 space-y-3 text-[14px] text-ink/75">
              <li>
                <a href={siteConfig.emailHref} className={`break-all ${linkClass}`}>
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href={siteConfig.phoneHref} className={linkClass}>
                  {siteConfig.phone}
                </a>
              </li>
              <li>{siteConfig.serviceArea}</li>
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 space-y-2 border-t border-hairline pt-6 text-[12px] leading-relaxed text-ink/70">
          {/* TO CONFIRM: registration number and registered body. */}
          <p>
            Registered NGO in Ghana &mdash; registration no.{" "}
            {siteConfig.registrationNo}
          </p>
          <p>Some images are illustrative.</p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.legalName}. All
              rights reserved.
            </p>
            <Link
              href="/privacy"
              className="underline underline-offset-4 transition-colors duration-200 hover:text-ink"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
