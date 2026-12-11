import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHead, h3, lead, pad, wrap } from "@/components/ui/Section";
import { FinalCTA, VentureLogo } from "@/components/sections/Home";
import { ventures } from "@/data/ventures";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("About UUO Innovation Private Limited", "About UUO Innovation Private Limited (UUO): the parent company building and scaling napEazy, BulkBuyers and Adihuman across product, sourcing and personalization.", "/about");

const values = [
  ["Build useful things", "We pursue products and businesses that make everyday life more comfortable and work more efficient."],
  ["Independent brands", "Each business keeps its own brand, website and customers while sharing UUO's experience."],
  ["Follow through", "Quality, delivery and after-sales support matter as much as the idea."],
];

export default function About() {
  return (
    <>
      <PageHero crumbs={[{ label: "About" }]} title="About UUO Innovation" intro="UUO Innovation Private Limited builds, operates and scales businesses across product, sourcing and personalization." image={ventures[0].image} imageAlt={ventures[0].imageAlt} focus={ventures[0].focus} />
      <Section className={pad}>
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
          <SectionHead title="Who we are" />
          <div className={`${lead} space-y-4`}>
            <p>UUO is the parent company of napEazy, BulkBuyers and Adihuman: ergonomic consumer products, international sourcing and manufacturing, and personalized merchandise and corporate gifting.</p>
            <p>Operating several businesses lets us share design, sourcing and production knowledge between them, while each brand stays focused on its own customers.</p>
            {/* TODO(client): add founding year, leadership and registered address once confirmed. */}
          </div>
        </div>
      </Section>
      <Section tone="mist" className={pad}>
        <div className={wrap}>
          <SectionHead title="How we operate" />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {values.map(([t, d]) => (
              <li key={t} className="rounded-lg border border-line bg-white p-6"><h3 className={h3}>{t}</h3><p className="mt-2 leading-relaxed text-muted">{d}</p></li>
            ))}
          </ul>
        </div>
      </Section>
      <Section className={pad}>
        <div className={wrap}>
          <SectionHead title="Our businesses" />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {ventures.map((v) => (
              <li key={v.slug} className="rounded-lg border border-line p-6">
                <div className="flex h-14 items-center"><VentureLogo slug={v.slug} height={v.logoOnDark ? 56 : 36} tile /></div>
                <p className="mt-3 text-muted">{v.short}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <FinalCTA />
    </>
  );
}
