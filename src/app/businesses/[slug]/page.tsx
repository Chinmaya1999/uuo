import { notFound } from "next/navigation";
import Image from "next/image";
import { Check, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHead, lead, pad, wrap } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FinalCTA } from "@/components/sections/Home";
import { Products } from "@/components/sections/Products";
import { VentureLogo } from "@/components/sections/VentureLogo";
import { getVenture, ventures } from "@/data/ventures";
import { pageMeta } from "@/lib/seo";
import { accentText } from "@/data/accents";

export function generateStaticParams() {
  return ventures.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const v = getVenture((await params).slug);
  if (!v) return {};
  return pageMeta(v.name, v.short, `/businesses/${v.slug}`);
}

export default async function VenturePage({ params }: { params: Promise<{ slug: string }> }) {
  const v = getVenture((await params).slug);
  if (!v) notFound();
  return (
    <>
      <PageHero crumbs={[{ label: "Businesses", href: "/businesses" }, { label: v.name }]} eyebrow={v.category} title={v.name} intro={v.tagline + ". " + v.short} image={v.image} imageAlt={v.imageAlt} focus={v.focus ?? "50% 50%"} />
      <Section className={pad}>
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16`}>
          <div>
            <div className="mb-6"><VentureLogo slug={v.slug} height={v.logoOnDark ? 64 : 44} /></div>
            <p className={lead}>{v.long}</p>
            <p className="mt-6 text-sm font-semibold">Who it serves</p>
            <p className="mt-1 text-muted">{v.audience}</p>
            <div className="mt-8"><Button href={v.url} variant={v.theme} external>Visit {v.url.replace("https://", "")}</Button></div>
          </div>
          <div>
            <h2 className="text-xl font-bold">What {v.name} does</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {v.does.map((d) => <li key={d} className="flex gap-3 py-3.5"><Check size={20} className={`mt-0.5 shrink-0 ${accentText[v.theme]}`} aria-hidden="true" />{d}</li>)}
            </ul>
            {v.contact && (
              <div className="mt-8 rounded-lg bg-surface p-5">
                <h3 className="font-bold">Contact {v.name}</h3>
                <ul className="mt-3 space-y-2 text-[15px]">
                  {v.contact.phone && <li className="flex gap-3"><Phone size={18} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" /><a href={`tel:${v.contact.phone.replace(/\s/g, "")}`} className="hover:text-orange">{v.contact.phone}</a></li>}
                  {v.contact.address && <li className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" /><span>{v.contact.address}</span></li>}
                </ul>
                <p className="mt-3 text-sm text-muted">As published on {v.url.replace("https://", "")}.</p>
              </div>
            )}
          </div>
        </div>
      </Section>
      {v.gallery.length > 0 && (
        <Section tone="surface" className={pad} label="Gallery">
          <div className={wrap}>
            <SectionHead title="Gallery" />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {v.gallery.map((src) => (
                <li key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-bg">
                  <Image src={src} alt={`${v.name}: ${v.imageAlt}`} fill sizes="(min-width:1024px) 380px, 100vw" className="object-cover" />
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}
      {v.slug === "napeazy" && <Products />}
      <FinalCTA />
    </>
  );
}
