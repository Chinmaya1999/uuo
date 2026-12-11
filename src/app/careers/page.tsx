import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHead, pad, wrap } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Careers at UUO Innovation", "Careers at UUO Innovation Private Limited: join the team behind napEazy, BulkBuyers and Adihuman.", "/careers");

export default function Careers() {
  return (
    <>
      <PageHero crumbs={[{ label: "Careers" }]} title="Careers" intro="UUO brings together product, sourcing and commerce. If that range interests you, get in touch." />
      <Section className={pad}>
        <div className={wrap}>
          <SectionHead title="Join UUO" intro="We don't have specific openings listed right now, but we are always glad to meet people who care about product, sourcing, design and commerce. Tell us about yourself and the kind of work you would like to do." />
          <ul className="mt-6 grid gap-3 text-muted sm:grid-cols-3">
            <li className="rounded-lg border border-line p-4">Product design and development</li>
            <li className="rounded-lg border border-line p-4">Sourcing, manufacturing and operations</li>
            <li className="rounded-lg border border-line p-4">Marketing, sales and corporate gifting</li>
          </ul>
          <div className="mt-8"><Button href="/contact?type=Careers">Introduce yourself</Button></div>
        </div>
      </Section>
    </>
  );
}
