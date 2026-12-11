import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, Check, Code2, Gift, Globe2, Lightbulb, PenTool } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Section, SectionHead, h1, h3, lead, pad, wrap } from "@/components/ui/Section";
import { featuredProducts, ventures } from "@/data/ventures";
import { services } from "@/data/services";
import { clients } from "@/data/clients";
import type { Service } from "@/types";

const icons: Record<Service["icon"], typeof Code2> = { code: Code2, lightbulb: Lightbulb, globe: Globe2, briefcase: Briefcase, gift: Gift, pen: PenTool };

export function VentureLogo({ slug, height = 40, tile = false }: { slug: string; height?: number; tile?: boolean }) {
  const v = ventures.find((x) => x.slug === slug)!;
  const width = Math.round((height * v.logoWidth) / v.logoHeight);
  const img = <Image src={v.logo} alt={v.name} width={width} height={height} style={{ width, height }} />;
  return v.logoOnDark && tile ? <span className="inline-flex rounded bg-navy p-1">{img}</span> : img;
}

export function Hero() {
  return (
    <section className="bg-navy text-white">
      <div className={`${wrap} grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-14`}>
        <div>
          <h1 className={h1}>
            <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.18em] text-white/65">UUO Innovation Private Limited</span>
            We build what moves the world forward.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            UUO Innovation Private Limited is the parent company of napEazy, BulkBuyers and Adihuman: ergonomic products, global sourcing and personalized merchandise under one roof.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/ecosystem">Explore our businesses</Button>
            <Button href="/contact" variant="outlineLight">Contact us</Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-lg bg-navy-2">
            <Image src="/images/napeazy-yoga.jpg" alt={ventures[0].imageAlt} fill priority sizes="(min-width:1024px) 560px, 100vw" className="object-cover" style={{ objectPosition: "63% 50%" }} />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-navy-2">
            <Image src="/images/bulkbuyers-packing.jpg" alt={ventures[1].imageAlt} fill sizes="(min-width:1024px) 280px, 50vw" className="object-cover" />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-navy-2">
            <Image src="/images/adihuman-print.jpg" alt={ventures[2].imageAlt} fill sizes="(min-width:1024px) 280px, 50vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Strip with the three real brand logos. */
export function BrandStrip() {
  return (
    <section aria-label="Our brands" className="border-b border-line bg-white">
      <div className={`${wrap} flex flex-col items-center gap-6 py-8 md:flex-row md:justify-between`}>
        <p className="text-sm font-semibold text-muted">Our businesses</p>
        <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-5">
          {ventures.map((v) => (
            <li key={v.slug}>
              <Link href={`/ecosystem/${v.slug}`} aria-label={v.name} className="block opacity-90 transition hover:opacity-100">
                <VentureLogo slug={v.slug} height={v.logoOnDark ? 56 : 38} tile />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  return (
    <Section className={pad} label="About UUO">
      <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
        <SectionHead label="About UUO" title="One parent company, three independent businesses" />
        <Reveal className="space-y-4">
          <p className={lead}>
            UUO Innovation Private Limited builds, operates and scales businesses across product, sourcing and personalization. Each business keeps its own brand and customers, and shares UUO&apos;s operating experience.
          </p>
          <ul className="space-y-2.5 pt-2">
            {["napEazy: ergonomic wellness and travel products", "BulkBuyers: global sourcing and manufacturing", "Adihuman: personalized merchandise and corporate gifting"].map((t) => (
              <li key={t} className="flex gap-3"><Check size={20} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />{t}</li>
            ))}
          </ul>
          <Link href="/about" className="inline-flex min-h-11 items-center gap-2 pt-2 font-semibold text-brand hover:text-brand-dark">
            More about UUO <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}

export function Businesses() {
  return (
    <Section tone="mist" className={pad} label="Our businesses">
      <div className={wrap}>
        <SectionHead title="Our businesses" intro="Three operating businesses, each with its own website, customers and team." />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {ventures.map((v, i) => (
            <Reveal key={v.slug} delay={i * 0.06} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white">
                <div className="relative aspect-[16/10] bg-mist">
                  <Image src={v.image} alt={v.imageAlt} fill sizes="(min-width:1024px) 380px, 100vw" className="object-cover" style={{ objectPosition: v.focus ?? "50% 50%" }} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex h-14 items-center"><VentureLogo slug={v.slug} height={v.logoOnDark ? 56 : 38} tile /></div>
                  <p className="mt-3 text-sm font-semibold" style={{ color: v.slug === "adihuman" ? "#8a6500" : v.accent }}>{v.tagline}</p>
                  <p className="mt-3 flex-1 leading-relaxed text-muted">{v.short}</p>
                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
                    <Link href={`/ecosystem/${v.slug}`} className="inline-flex min-h-11 items-center gap-1.5 text-brand hover:text-brand-dark">Learn more <ArrowRight size={16} aria-hidden="true" /></Link>
                    <a href={v.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-ink hover:text-brand">Visit website</a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Products() {
  return (
    <Section className={pad} label="napEazy products">
      <div className={wrap}>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHead label="From napEazy" title="Products we make" intro="A selection from the napEazy range. Pricing and availability are on napeazy.com." />
          <Button href="https://napeazy.com" external variant="outline" className="self-start sm:self-auto">Shop on napeazy.com</Button>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {featuredProducts.map((p) => (
            <li key={p.name}>
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="group block h-full rounded-lg border border-line bg-white transition hover:border-ink/40 hover:shadow-md">
                <div className="relative aspect-square overflow-hidden rounded-t-lg bg-mist">
                  <Image src={p.image} alt={p.name} fill sizes="(min-width:1024px) 380px, 50vw" className="object-cover" />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="text-base font-bold leading-snug sm:text-lg">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted sm:text-[15px]">{p.note}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function ServicesGrid({ compact = false }: { compact?: boolean }) {
  return (
    <Section tone="mist" className={pad} label="Services">
      <div className={wrap}>
        <SectionHead title="What we offer" intro="Services delivered by UUO and through its three businesses." />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = icons[s.icon];
            return (
              <li key={s.slug} className="rounded-lg border border-line bg-white p-6">
                <span className="inline-flex size-11 items-center justify-center rounded-md bg-navy text-white"><Icon size={22} aria-hidden="true" /></span>
                <h3 className={`${h3} mt-4`}>{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.summary}</p>
                {!compact && (
                  <ul className="mt-4 space-y-1.5 text-[15px]">
                    {s.points.map((p) => <li key={p} className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />{p}</li>)}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
        {compact && <div className="mt-8"><Button href="/services" variant="dark">View all services</Button></div>}
      </div>
    </Section>
  );
}

export function Clients() {
  return (
    <Section className="py-14 sm:py-16" label="Our clients">
      <div className={wrap}>
        <SectionHead label="Our clients" title="Organisations we design and consult for" intro="Beyond our own brands, UUO takes on design and consulting work for established organisations." />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
          {clients.map((c) => (
            <li key={c.name}>
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-lg border border-line bg-white p-6 transition-shadow hover:shadow-md">
                <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-md bg-navy text-lg font-extrabold text-white">{c.name.charAt(0)}</span>
                <span className="grow">
                  <span className="block text-xl font-bold leading-tight">{c.name}</span>
                  <span className="mt-0.5 block text-sm text-muted">{c.note} · {c.url.replace("https://", "")}</span>
                </span>
                <ArrowRight size={18} aria-hidden="true" className="shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-brand" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

const steps = [
  ["Brief", "You tell us what you want to make, source or customize."],
  ["Plan", "We agree scope, materials, timelines and quantities."],
  ["Develop", "Design, samples and approvals with the right business team."],
  ["Produce", "Manufacturing or printing with quality checks."],
  ["Deliver", "Packing, shipment and after-delivery support."],
];

export function Process() {
  return (
    <Section className={pad} label="How we work">
      <div className={wrap}>
        <SectionHead title="How we work" intro="The same simple process applies across all three businesses." />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(([t, d], i) => (
            <li key={t} className="rounded-lg border border-line p-5">
              <span className="flex size-8 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">{i + 1}</span>
              <h3 className="mt-3 text-lg font-bold">{t}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-muted">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export function WhyUUO() {
  const items = [
    ["Own product experience", "We design, make and sell our own products through napEazy."],
    ["Sourcing and manufacturing", "BulkBuyers handles vendors, production and quality control."],
    ["Corporate gifting and merchandise", "Adihuman delivers customized products for teams and events."],
    ["One point of contact", "One inquiry reaches all three businesses."],
  ];
  return (
    <Section tone="mist" className={pad} label="Why UUO">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16`}>
        <SectionHead title="Why work with UUO" intro="We run real businesses, not just advise on them." />
        <ul className="grid gap-4 sm:grid-cols-2">
          {items.map(([t, d]) => (
            <li key={t} className="rounded-lg border border-line bg-white p-5">
              <h3 className="font-bold">{t}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function FinalCTA() {
  return (
    <Section tone="navy" className="py-14 sm:py-16" label="Contact">
      <div className={`${wrap} flex flex-col items-start justify-between gap-6 md:flex-row md:items-center`}>
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Talk to our team</h2>
          <p className="mt-2 text-white/75">Partnerships, bulk orders, sourcing or corporate gifting. Send us your requirement and we will reply by email.</p>
        </div>
        <Button href="/contact" variant="white" className="w-full md:w-auto">Send an inquiry</Button>
      </div>
    </Section>
  );
}
