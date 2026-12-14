import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

// Body: Geist.
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

// Headlines: Fraunces, a warm variable serif. SOFT rounds the letterforms;
// opsz tunes the contrast to the size.
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "opsz"],
});

const DEFAULT_TITLE = `${siteConfig.name} | NGO supporting children, women and communities in Ghana`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "NGO Ghana",
    "charity Ghana",
    "donate to Ghana",
    "education for children Ghana",
    "women's cooperatives Ghana",
    "clean water Ghana",
    "volunteer in Ghana",
    "Lucy Dzorgbenyiue Global Memorial Foundation",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_GH",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: DEFAULT_TITLE,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: siteConfig.description,
  },
  // Search Console / Bing ownership tokens, set in Vercel's environment
  // variables (they're public tokens, not secrets). Omitted when unset.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

// Structured data: tells search engines this is a non-profit in Ghana,
// what it works on, and how to contact it.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      alternateName: siteConfig.alternateNames,
      inLanguage: "en-GH",
      publisher: { "@id": `${siteConfig.url}/#organization` },
    },
    {
      "@type": "NGO",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      alternateName: siteConfig.alternateNames,
      description: siteConfig.description,
      slogan: siteConfig.tagline,
      url: siteConfig.url,
      logo: `${siteConfig.url}/icon.svg`,
      email: siteConfig.email,
      telephone: siteConfig.phoneHref.replace("tel:", ""),
      areaServed: { "@type": "Country", name: "Ghana" },
      knowsAbout: [
        "Education",
        "Community health",
        "Women's livelihoods",
        "Youth vocational skills",
        "Clean water",
      ],
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#f6f1e7",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GH"
      className={cn(
        "h-full antialiased",
        geist.variable,
        geistMono.variable,
        fraunces.variable,
      )}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
