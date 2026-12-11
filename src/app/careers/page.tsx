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
          {/* TODO(client): list open positions here when available. */}
          <SectionHead title="Open positions" intro="There are no open positions listed right now. You can still introduce yourself and tell us how you would like to contribute." />
          <div className="mt-8"><Button href="/contact">Contact us</Button></div>
        </div>
      </Section>
    </>
  );
}
