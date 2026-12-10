import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/footer/Footer";
import { MotionProvider } from "@/components/animations/Reveal";
import { site } from "@/data/site";
import { ventures } from "@/data/ventures";

const heading = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["600", "700", "800"] });
const body = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const viewport: Viewport = { themeColor: "#0B1B33" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.short} — Innovation without boundaries`, template: `%s — ${site.short}` },
  description: site.description,
  openGraph: { siteName: site.short, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: site.short,
  url: site.url,
  logo: `${site.url}/logos/uuo-logo.png`,
  description: site.description,
  ...(site.contact.email && { email: site.contact.email }),
  ...(site.contact.phone && { telephone: site.contact.phone }),
  ...(site.socials.length && { sameAs: site.socials.map((s) => s.href) }),
  owns: ventures.map((v) => ({ "@type": "Brand", name: v.name, url: v.url })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-navy focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
