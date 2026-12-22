import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHead, pad, wrap } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/sections/ContactForm";

const culture = [
  ["Range of work", "Product, sourcing, technology and commerce sit side by side."],
  ["Hands-on", "We run our own businesses, so ideas are tried in practice."],
  ["Follow through", "We care about quality and what happens after delivery."],
];

export function CareersSection({ home = false, positions }: { home?: boolean; positions?: ReactNode }) {
  return (
    <>
      <PageHero crumbs={home ? undefined : [{ label: "Careers" }]} eyebrow="Careers" title={<>Build what&apos;s <span className="text-red">next.</span></>} intro="UUO brings together product, sourcing and commerce. If that range interests you, get in touch.">
        <div className="mt-8"><Button href={home ? "/careers#apply" : "#apply"} arrow>Introduce yourself</Button></div>
      </PageHero>
      <Section className={pad} label="Company culture">
        <div className={wrap}>
          <SectionHead title="How we work together" />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {culture.map(([t, d]) => (
              <li key={t} className="rounded-2xl border border-line bg-card p-6"><h3 className="text-lg font-bold">{t}</h3><p className="mt-2 leading-relaxed text-muted">{d}</p></li>
            ))}
          </ul>
          <h2 className="mt-14 text-2xl font-bold">Open positions</h2>
          {positions ?? <p className="mt-3 max-w-2xl text-muted">See our current openings and apply on the <Link href="/careers" className="font-semibold text-orange hover:underline">Careers page</Link>.</p>}
        </div>
      </Section>
      {!home && (
      <Section id="apply" tone="surface" className={pad} label="Application">
        <div className={`${wrap} max-w-3xl`}>
          <div className="relative rounded-2xl bg-paper p-6 text-ink [color-scheme:light] sm:p-8">
            <h2 className="mb-5 text-xl font-bold">Send us your application</h2>
            <ContactForm careers />
          </div>
        </div>
      </Section>
      )}
    </>
  );
}
