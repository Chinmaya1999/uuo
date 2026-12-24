import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, wrap } from "@/components/ui/Section";
import { accentFill, accentText } from "@/data/accents";
import { Reveal } from "@/components/animations/Reveal";
import { featuredProducts, getVenture } from "@/data/ventures";

const order = ["napeazy", "adihuman", "bulkbuyers"];
const glow = {
  red: "from-red/15",
  teal: "from-teal/15",
  orange: "from-orange/15",
};

type Tile = { name: string; note?: string; image: string; href?: string };

function tilesFor(slug: string): Tile[] {
  const v = getVenture(slug)!;
  if (slug === "napeazy") return featuredProducts.slice(0, 6);
  return [
    { name: v.does[0], image: v.image },
    ...v.gallery.map((g, i) => ({ name: v.does[i + 1] ?? v.name, image: g })),
  ];
}

export function BusinessesSection({ home = false }: { home?: boolean }) {
  return (
    <>
      <PageHero
        crumbs={home ? undefined : [{ label: "Businesses" }]}
        eyebrow="Our Businesses"
        title={<>A growing portfolio<br />of <span className="text-orange">business ventures.</span></>}
        aside="From personalized products to wellness and global commerce, our businesses create tangible value for individuals, brands and enterprises."
      />
      <Section label="Our businesses" className="pb-20">
        <ul className={`${wrap} flex flex-col gap-8`}>
          {order.map((slug, i) => {
            const v = getVenture(slug)!;
            const tiles = tilesFor(slug);
            return (
              <li key={slug}>
                <Reveal delay={i * 0.06}>
                  <article className={`overflow-hidden rounded-3xl border border-line bg-gradient-to-br to-card bg-card ${glow[v.theme]}`}>
                    <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 lg:p-10">
                      <div className="flex flex-col">
                        <p className={`text-[11px] font-bold uppercase tracking-[0.18em] ${accentText[v.theme]}`}>{v.category}</p>
                        <h2 className="mt-2 text-4xl font-extrabold">{v.name}</h2>
                        <p className="mt-1 text-white/60">{v.tagline}</p>
                        <p className="mt-4 leading-relaxed text-white/75">{v.short}</p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {v.does.map((d) => (
                            <li key={d} className="rounded-full border border-line px-3 py-1 text-sm text-white/80">{d}</li>
                          ))}
                        </ul>
                        <div className="mt-auto flex flex-wrap gap-3 pt-8">
                          <Link href={`/businesses/${slug}`} className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-bold transition ${accentFill[v.theme]}`}>
                            Explore {v.name} <ArrowRight size={17} aria-hidden="true" />
                          </Link>
                          <a href={v.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line px-5 py-2.5 font-semibold text-white/80 transition hover:border-white/40">
                            Visit website <ArrowUpRight size={16} aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                      <ul className={`grid gap-3 ${tiles.length > 3 ? "grid-cols-2 sm:grid-cols-3" : tiles.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
                        {tiles.map((t) => {
                          const inner = (
                            <>
                              <div className="relative aspect-square overflow-hidden bg-white/5">
                                <Image src={t.image} alt={t.name} fill sizes="(min-width:1024px) 220px, 45vw" className="object-cover transition duration-500 group-hover/t:scale-105" />
                              </div>
                              <div className="p-3">
                                <p className="text-sm font-bold leading-snug">{t.name}</p>
                                {t.note && <p className="mt-0.5 text-xs text-white/60">{t.note}</p>}
                              </div>
                            </>
                          );
                          const cls = "group/t block overflow-hidden rounded-xl border border-line bg-ink/40 transition hover:-translate-y-0.5 hover:border-white/30";
                          return (
                            <li key={t.name}>
                              {t.href ? (
                                <a href={t.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                              ) : (
                                <Link href={`/businesses/${slug}`} className={cls}>{inner}</Link>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
