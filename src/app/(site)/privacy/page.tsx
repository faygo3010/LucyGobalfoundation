import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site-config";
import { PageHeader } from "@/components/ui-bits";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.legalName} collects, uses and protects your personal data, under Ghana's Data Protection Act, 2012 (Act 843).`,
  alternates: { canonical: "/privacy" },
};

const { privacy } = siteConfig;
const linkClass =
  "text-ink underline underline-offset-4 transition-colors duration-200 hover:text-signal";

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        lede={`How we collect, use and protect your personal data. Last updated ${privacy.lastUpdated}.`}
      />

      <section className="px-4 py-16 pb-28 sm:px-6 lg:px-8 lg:pb-36">
        <div className="mx-auto max-w-2xl space-y-12">
          <Section title="Who we are">
            <p>
              {siteConfig.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is a
              non-profit organisation in Ghana and the data controller for
              personal data collected through this website. We handle personal
              data in line with Ghana&apos;s Data Protection Act, 2012 (Act
              843). Questions about this policy go to{" "}
              <a className={linkClass} href={siteConfig.emailHref}>
                {siteConfig.email}
              </a>
              .
            </p>
          </Section>

          <Section title="What we collect">
            <p>
              When you send us a message, we collect what you choose to give
              us: your name, email address, phone number if provided, the topic
              of your message (for example donation, volunteering or
              partnership) and anything you write.
            </p>
            <p>
              This website does not take online payments. If you give by Mobile
              Money or bank transfer, the payment is handled by your provider
              and ours, and we may keep a record of the gift.
            </p>
          </Section>

          <Section title="How we use it">
            <p>
              Only to reply to you, to arrange volunteering or partnerships,
              to thank and record donors, and to meet our legal and accounting
              duties. We never sell your data or use it for third-party
              marketing.
            </p>
          </Section>

          <Section title="How long we keep it">
            <p>
              General messages are deleted after {privacy.retentionEnquiries}.
              Donation records are kept for {privacy.retentionDonations} so we
              can meet our financial record-keeping duties.
            </p>
          </Section>

          <Section title="Who processes it">
            <p>
              Messages from the contact form are delivered by email through
              Resend and stored in our admin panel, and the website is hosted by
              Vercel, which also provides simple, aggregated visitor
              statistics. These providers act only on our instructions and may
              process data outside Ghana; we use them because they apply
              appropriate security measures.
            </p>
          </Section>

          <Section title="Your rights">
            <p>
              Under the Data Protection Act, 2012 (Act 843) you can ask to see,
              correct or delete the personal data we hold about you, and you can
              object to how it is used, by emailing us. If you are unhappy with
              how we handle your data, you can complain to Ghana&apos;s Data
              Protection Commission at{" "}
              <a
                className={linkClass}
                href="https://www.dataprotection.org.gh"
                target="_blank"
                rel="noopener noreferrer"
              >
                dataprotection.org.gh
              </a>
              .
            </p>
          </Section>

          <Section title="Photos and stories">
            <p>
              We commit to sharing photographs and stories of people with their
              consent, or the consent of a parent or guardian for children, and
              with dignity. Some images on this website are illustrative.
            </p>
          </Section>
        </div>
      </section>
    </>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl text-ink">{title}</h2>
      <div className="mt-4 space-y-4 text-[16px] leading-relaxed text-ink/80">
        {children}
      </div>
    </div>
  );
}
