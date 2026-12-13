import Image from "next/image";
import { Flag, Layers, Target } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Section, SectionHead, h2, lead, pad, wrap } from "@/components/ui/Section";
import { Reveal } from "@/components/animations/Reveal";
import { site } from "@/data/site";

const pillars = [
  { icon: Target, color: "text-red", title: "Our Vision", text: "To build meaningful businesses and solutions that create lasting value." },
  { icon: Flag, color: "text-red", title: "Our Mission", text: "To turn ideas into scalable products, impactful solutions and growing businesses." },
  { icon: Layers, color: "text-red", title: "Our Approach", text: "A blend of creativity, technology and business thinking, focused on real-world impact." },
];

const values = [
  ["Build useful things", "We pursue products and businesses that make everyday life more comfortable and work more efficient.", "border-t-red"],
  ["Independent brands", "Each business keeps its own brand, website and customers while sharing UUO's experience.", "border-t-teal"],
  ["Follow through", "Quality, delivery and after-sales support matter as much as the idea.", "border-t-orange"],
];

const why = [
  ["Own product experience", "We design, make and sell our own products through napEazy."],
  ["Sourcing and manufacturing", "BulkBuyers handles vendors, production and quality control."],
  ["Corporate gifting and merchandise", "Adihuman delivers customized products for teams and events."],
  ["One point of contact", "One enquiry reaches every part of the group."],
];

export function AboutSection({ home = false }: { home?: boolean }) {
  return (
    <>
      <PageHero
        crumbs={home ? undefined : [{ label: "About" }]}
        eyebrow="About UUO"
        title={<>Not just a company.<br />An ecosystem of <span className="text-teal">possibilities.</span></>}
        intro="UUO Innovation operates across multiple business areas, connecting technology, products, creativity and strategic execution."
        image="/images/universe/about.jpg"
      />

      <Section tone="paper" label="Vision, mission and approach" className="py-12 sm:py-14">
        <ul className={`${wrap} grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ink/15`}>
          {pillars.map(({ icon: Icon, color, title, text }, i) => (
            <li key={title} className="md:px-8 md:first:pl-0">
              <Reveal delay={i * 0.08}>
                <Icon size={30} strokeWidth={1.5} className={color} aria-hidden="true" />
                <h2 className="mt-4 text-lg font-bold">{title}</h2>
                <p className="mt-2 max-w-xs leading-relaxed text-ink/75">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <section aria-label="Leadership" className="grid lg:grid-cols-2">
        <div className="relative min-h-72">
          <Image src="/images/universe/leader.jpg" alt="Curved facade lit from within at night" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex items-center px-5 py-16 sm:px-12">
          <Reveal className="max-w-md border-l-2 border-red pl-6">
            <h2 className={h2}>Leadership</h2>
            <p className="mt-3 leading-relaxed text-muted">A team of builders, problem-solvers and business leaders with a shared belief in innovation and long-term value.</p>
            {/* TODO(client): add leadership names and photographs, then link this to them. */}
            <Button href="/contact" variant="outline" arrow className="mt-6">Talk to Our Team</Button>
          </Reveal>
        </div>
      </section>

      {!home && (
      <>
      <Section tone="surface" className={pad} label="Our story and philosophy">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
          <Reveal>
            <SectionHead title="Our Story" />
            <p className={`${lead} mt-4`}>UUO Innovation Private Limited was established in {site.founded}. Today it is the parent company of napEazy, BulkBuyers and Adihuman: ergonomic consumer products, international sourcing and manufacturing, and personalized merchandise and corporate gifting.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHead title="Our Philosophy" />
            <p className={`${lead} mt-4`}>We would rather run real businesses than only advise on them. Operating several lets us share design, sourcing and production knowledge between them, while each brand stays focused on its own customers.</p>
          </Reveal>
        </div>
      </Section>

      <Section className={pad} label="Our values">
        <div className={wrap}>
          <SectionHead title="Our Values" />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {values.map(([t, d, top], i) => (
              <li key={t}>
                <Reveal delay={i * 0.08} className={`h-full rounded-2xl border border-t-2 border-line bg-card p-6 ${top}`}>
                  <h3 className="text-xl font-bold">{t}</h3><p className="mt-2 leading-relaxed text-muted">{d}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="surface" className={pad} label="Why UUO">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
          <SectionHead title="Why UUO" intro="One partner across ideas, products and supply." />
          <dl className="divide-y divide-line border-y border-line">
            {why.map(([t, d]) => (
              <div key={t} className="grid gap-1 py-5 sm:grid-cols-[1fr_1.4fr] sm:gap-6">
                <dt className="font-bold">{t}</dt>
                <dd className="text-muted">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
      {/* TODO(client): add a company timeline once there are dated milestones to show. */}
      </>
      )}
    </>
  );
}
