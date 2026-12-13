import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, wrap } from "@/components/ui/Section";
import { accentBg, accentHover, accentText } from "@/data/accents";
import { Reveal } from "@/components/animations/Reveal";
import { getVenture } from "@/data/ventures";

const order = ["adihuman", "napeazy", "bulkbuyers"];
const tint = { red: "from-red/20", teal: "from-teal/20", orange: "from-orange/20" };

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
        <ul className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {order.map((slug, i) => {
            const v = getVenture(slug)!;
            return (
              <li key={slug}>
                <Reveal delay={i * 0.08} className="h-full">
                <Link href={`/businesses/${slug}`} className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition duration-300 hover:-translate-y-1 ${accentHover[v.theme]}`}>
                  <div className="relative aspect-square overflow-hidden">
                    <Image src={v.cardImage} alt={v.cardAlt} fill sizes="(min-width:768px) 380px, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className={`flex flex-1 flex-col bg-gradient-to-t to-transparent p-6 ${tint[v.theme]}`}>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/80">{v.category}</p>
                    <h2 className="mt-2 text-3xl font-extrabold">{v.name}</h2>
                    <p className="mt-2 flex-1 leading-relaxed text-white/75">{v.cardText}</p>
                    <span className={`mt-5 inline-flex items-center gap-2 font-bold ${accentText[v.theme]}`}>
                      Explore {v.name} <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                    </span>
                    <span aria-hidden="true" className={`mt-3 block h-0.5 w-full opacity-60 ${accentBg[v.theme]}`} />
                  </div>
                </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
