import Image from "next/image";
import Link from "next/link";
import { h1, wrap } from "@/components/ui/Section";
import { site } from "@/data/site";

type Crumb = { label: string; href?: string };

/** Standard inner-page banner: breadcrumb, title, intro and optional photo. */
export function PageHero({ crumbs, title, intro, image, imageAlt, focus }: { crumbs: Crumb[]; title: string; intro?: string; image?: string; imageAlt?: string; focus?: string }) {
  return (
    <section className="bg-navy text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [{ label: "Home", href: "/" }, ...crumbs].map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.label,
              ...(c.href ? { item: `${site.url}${c.href === "/" ? "" : c.href}` } : {}),
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <div className={`${wrap} grid items-center gap-10 py-14 sm:py-16 ${image ? "lg:grid-cols-[1.1fr_1fr]" : ""}`}>
        <div>
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-white/65">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span aria-current="page" className="text-white">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className={h1}>{title}</h1>
          {intro && <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">{intro}</p>}
        </div>
        {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-navy-2">
            <Image src={image} alt={imageAlt ?? ""} fill priority sizes="(min-width:1024px) 520px, 100vw" className="object-cover" style={{ objectPosition: focus ?? "50% 50%" }} />
          </div>
        )}
      </div>
    </section>
  );
}
