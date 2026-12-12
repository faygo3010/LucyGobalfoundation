import type { Metadata } from "next";
import { enquiryTypes, siteConfig, waysToHelp, type EnquiryTypeValue } from "@/lib/site-config";
import { getContent } from "@/lib/content";
import Reveal from "@/components/Reveal";
import EnquiryForm from "@/components/EnquiryForm";
import { Eyebrow, Leaf, PageHeader } from "@/components/ui-bits";

export const metadata: Metadata = {
  title: "Get involved",
  description: `Donate, volunteer or partner with ${siteConfig.name}. Send us a message and we will get back to you.`,
  alternates: { canonical: "/get-involved" },
};

const contactRows = [
  { label: "Email", value: siteConfig.email, href: siteConfig.emailHref },
  { label: "Phone", value: siteConfig.phone, href: siteConfig.phoneHref },
  {
    label: "WhatsApp",
    value: "Message us",
    href: siteConfig.whatsappHref,
    external: true,
  },
];

export default async function GetInvolvedPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const defaultType: EnquiryTypeValue | "" =
    enquiryTypes.find((t) => t.value === type)?.value ?? "";
  const { details } = await getContent();
  const donationLines = details.donationDetails
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  return (
    <>
      <PageHeader
        eyebrow="Get involved"
        title="Give, volunteer or partner with us"
        lede={`However you would like to help, send us a message below. ${siteConfig.replyTime}`}
      />

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-12">
          <Reveal className="grid content-start gap-6 lg:col-span-5">
            {/* Donate: details are editable in the admin panel. */}
            <div id="donate" className="card-forest scroll-mt-28 p-8">
              <Eyebrow tone="dark">Donate</Eyebrow>
              <h2 className="font-display mt-4 text-3xl text-snow">
                How to give
              </h2>
              <ul className="mt-5 grid gap-3">
                {donationLines.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-snow/95"
                  >
                    <Leaf className="mt-1.5 text-glow" />
                    {line}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[13px] leading-relaxed text-snow/80">
                We do not take online card payments on this website. Please
                only use the details shown here, and contact us if anything
                looks different.
              </p>
            </div>

            <div id="volunteer" className="card scroll-mt-28 p-8">
              <Eyebrow>Volunteer</Eyebrow>
              <h2 className="font-display mt-4 text-3xl text-ink">
                Offer your time
              </h2>
              <p className="mt-4 text-pretty text-[15px] leading-relaxed text-ink/80">
                {waysToHelp[1].body}{" "}
                Choose &ldquo;Volunteering&rdquo; in the form
                and tell us your skills, your availability and where you would
                like to help. All volunteers are asked to follow our
                safeguarding commitments.
              </p>
            </div>

            <div className="card divide-y divide-hairline">
              {contactRows.map((row) => (
                <div key={row.label} className="px-8 py-5">
                  <p className="label-caps text-ink/70">{row.label}</p>
                  <a
                    href={row.href}
                    {...(row.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="mt-1.5 block break-all text-[16px] text-ink transition-colors duration-200 hover:text-signal"
                  >
                    {row.value}
                  </a>
                </div>
              ))}
              <div className="px-8 py-5">
                <p className="label-caps text-ink/70">Based in</p>
                <p className="mt-1.5 text-[16px] text-ink">{siteConfig.serviceArea}</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <EnquiryForm defaultType={defaultType} />
          </Reveal>
        </div>
      </section>
      <div className="pb-24 lg:pb-32" />
    </>
  );
}
