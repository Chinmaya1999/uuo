import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHead, h3, lead, pad, wrap } from "@/components/ui/Section";
import { FinalCTA } from "@/components/sections/Home";
import { ventures } from "@/data/ventures";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Innovation & Product Design", "How UUO Innovation designs and develops products, from ergonomic research to manufacturing.", "/innovation");

const stages = [
  ["Research", "We start with how people actually sit, travel and work."],
  ["Design", "Ergonomic and material choices are tested before production."],
  ["Prototype", "Samples are reviewed and improved with real use."],
  ["Production", "Manufacturing with quality control, through BulkBuyers where suited."],
];

export default function Innovation() {
  return (
    <>
      <PageHero crumbs={[{ label: "Innovation" }]} eyebrow="Innovation" title={<>Products that start with a <span className="text-orange">real problem.</span></>} intro="Built to be used every day." focus="50% 50%" image="/images/napeazy-office.jpg" imageAlt="Ergonomic napEazy pillows supporting a person working at a desk" />
      <Section className={pad}>
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <SectionHead title="Example: the napEazy 3-in-1 pillow" />
            <p className={`${lead} mt-4`}>napEazy&apos;s wellness pillow is designed to support the neck, back and lumbar area, so one product works for flights, desk work and rest.</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface">
            <Image src="/images/napeazy-combo.jpg" alt={ventures[0].name + " pillow and PackEazy bag"} fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
          </div>
        </div>
      </Section>
      <Section tone="surface" className={pad}>
        <div className={wrap}>
          <SectionHead title="How we develop products" />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map(([t, d], i) => (
              <li key={t} className="rounded-lg border border-line bg-bg p-6">
                <span className="flex size-8 items-center justify-center rounded-full bg-red text-sm font-bold text-white">{i + 1}</span>
                <h3 className={`${h3} mt-3`}>{t}</h3><p className="mt-1.5 text-[15px] text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>
      <FinalCTA />
    </>
  );
}
