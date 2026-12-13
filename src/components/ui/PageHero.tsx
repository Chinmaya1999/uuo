import Image from "next/image";
import type { ReactNode } from "react";
import { h1, wrap } from "@/components/ui/Section";
import { site } from "@/data/site";

type Crumb = { label: string; href?: string };

/**
 * Inner-page header: spaced eyebrow, headline, intro, optional side note and background picture.
 * Without `crumbs` it is a section heading inside another page (the home page).
 */
export function PageHero({ crumbs, eyebrow, title, intro, aside, image, imageAlt = "", focus, bare, children }: { crumbs?: Crumb[]; eyebrow?: string; title: ReactNode; intro?: string; aside?: string; image?: string; imageAlt?: string; focus?: string; bare?: boolean; children?: ReactNode }) {
  const Title = crumbs ? "h1" : "h2";
  return (
    <section className={bare ? "" : `relative isolate overflow-hidden ${crumbs ? "-mt-16 pt-16 lg:-mt-20 lg:pt-20" : ""}`}>
      {crumbs && <script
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
      />}
      {image ? (
        <div className="absolute inset-0 -z-10">
          <Image src={image} alt={imageAlt} fill priority={!!crumbs} sizes="100vw" className="object-cover" style={{ objectPosition: focus ?? "100% 50%" }} />
          <div className="absolute inset-0 bg-bg/65 lg:bg-transparent lg:bg-gradient-to-r lg:from-bg/80 lg:via-bg/20 lg:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-bg to-transparent" />
        </div>
      ) : (
        !bare && <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden"><div className="absolute -right-32 -top-48 size-[640px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-teal)_18%,transparent),transparent)] [animation:drift_14s_ease-in-out_infinite_alternate]" /></div>
      )}
      <div className={bare ? "pt-14 sm:pt-20" : `${wrap} flex flex-col justify-between gap-6 lg:flex-row lg:items-end ${image ? "py-20 sm:py-28" : "py-14 sm:py-20"}`}>
        <div className="max-w-xl lg:max-w-2xl">
          {eyebrow && <p className="rise mb-4 text-xs font-bold uppercase tracking-[0.3em] text-orange">{eyebrow}</p>}
          <Title className={`${h1} rise [animation-delay:80ms]`}>{title}</Title>
          {intro && <p className="rise mt-5 max-w-lg text-lg leading-relaxed text-white/80 [animation-delay:180ms]">{intro}</p>}
          {children}
        </div>
        {aside && <p className="rise max-w-sm text-[15px] leading-relaxed text-muted [animation-delay:260ms]">{aside}</p>}
      </div>
    </section>
  );
}
