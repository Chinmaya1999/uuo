import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Section, SectionHead, lead, pad, wrap } from "@/components/ui/Section";
import { FinalCTA } from "@/components/sections/Home";
import { Process } from "@/components/sections/Process";
import { accentText } from "@/data/accents";
import { services } from "@/data/services";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? pageMeta(s.title, s.summary, `/solutions/${s.slug}`) : {};
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const enquiry = `/contact?type=${encodeURIComponent(s.inquiry)}`;
  return (
    <>
      <PageHero crumbs={[{ label: "Solutions", href: "/solutions" }, { label: s.title }]} eyebrow="Our Solutions" title={s.title} intro={s.summary} image="/images/universe/solutions.jpg">
        <div className="mt-8"><Button href={enquiry} variant={s.accent} arrow>Enquire about this</Button></div>
      </PageHero>
      <Section className={pad} label="Overview and capabilities">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <div className="mb-5"><ServiceIcon service={s} size={40} /></div>
            <SectionHead title="Overview" />
            <p className={`${lead} mt-4`}>{s.overview}</p>
            <h2 className="mt-10 text-xl font-bold">Technologies and tools</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.technologies.map((t) => <li key={t} className="rounded-full border border-line px-4 py-2 text-sm">{t}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold">Capabilities</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {s.capabilities.map((c) => <li key={c} className="flex gap-3 py-3.5"><Check size={20} className={`mt-0.5 shrink-0 ${accentText[s.accent]}`} aria-hidden="true" />{c}</li>)}
            </ul>
            <h2 className="mt-10 text-xl font-bold">Benefits</h2>
            <ul className="mt-4 grid gap-3">
              {s.benefits.map((b) => <li key={b} className="rounded-xl border border-line bg-card p-4">{b}</li>)}
            </ul>
          </div>
        </div>
      </Section>
      <Process title="Development process" />
      <FinalCTA />
    </>
  );
}
