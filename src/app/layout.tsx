import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/footer/Footer";
import { Suspense } from "react";
import { SiteGreeting } from "@/components/navigation/SiteGreeting";
import { SiteChrome } from "@/components/navigation/SiteChrome";
import { MotionProvider } from "@/components/animations/Reveal";
import { site } from "@/data/site";
import { ventures } from "@/data/ventures";

const heading = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["600", "700", "800"] });
const body = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const viewport: Viewport = { themeColor: "#080B0E" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.short,
  title: { default: `${site.name} | UUO — ${site.tagline}`, template: `%s — ${site.short}` },
  description: site.description,
  keywords: [
    "UUO", "UUO Innovation", "UUO Innovation Private Limited", "UUO Innovation Pvt Ltd", "uuoinnovation",
    "napEazy", "BulkBuyers", "Adihuman", "ergonomic travel products", "global sourcing and manufacturing", "corporate gifting", "personalized merchandise",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  openGraph: { siteName: site.short, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  // Google Search Console / Bing Webmaster ownership tags (set at build time; omitted when empty).
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION && { google: process.env.GOOGLE_SITE_VERIFICATION }),
    ...(process.env.BING_SITE_VERIFICATION && { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }),
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      legalName: site.name,
      alternateName: ["UUO", "UUO Innovation", "UUO Innovation Pvt Ltd", "UUO Innovation Private Limited"],
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/logos/uuo-logo.png` },
      image: `${site.url}/logos/uuo-logo.png`,
      description: site.description,
      slogan: site.tagline,
      ...(site.contact.email && { email: site.contact.email }),
      ...(site.contact.phone && { telephone: site.contact.phone }),
      ...(site.socials.length && { sameAs: site.socials.map((s) => s.href) }),
      owns: ventures.map((v) => ({ "@type": "Brand", name: v.name, url: v.url })),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.short,
      alternateName: ["UUO", "UUO Innovation Private Limited", "UUO Innovation Pvt Ltd"],
      inLanguage: "en-IN",
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${heading.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-red focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <MotionProvider>
          <SiteChrome header={<Header />} greeting={<Suspense fallback={null}><SiteGreeting /></Suspense>} footer={<Footer />}>{children}</SiteChrome>
        </MotionProvider>
      </body>
    </html>
  );
}
