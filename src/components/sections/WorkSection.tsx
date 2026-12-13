import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { Section, wrap } from "@/components/ui/Section";
import { clients } from "@/data/clients";

/** Areas of work, not case studies. TODO(client): replace with approved projects when supplied. */
const work = [
  { title: "Digital Platforms", text: "Web, product and business platforms across industries.", image: "/images/universe/work-digital.jpg", alt: "Source code on a laptop screen", inquiry: "Technology Services" },
  { title: "Product & Brand Experiences", text: "Digital experiences, product interfaces and brand ecosystems.", image: "/images/universe/work-product.jpg", alt: "Stacked shipping containers at sunset", inquiry: "Product Innovation" },
  { title: "Business Solutions", text: "Technology-enabled solutions for growing enterprises.", image: "/images/universe/work-business.jpg", alt: "A row of solar panels under a blue sky", inquiry: "Business Partnership" },
];

const label = "flex items-center gap-3 text-sm font-bold";

export function WorkSection({ home = false }: { home?: boolean }) {
  return (
    <>
      <PageHero
        crumbs={home ? undefined : [{ label: "Our Work" }]}
        eyebrow="Our Work"
        title={<>Trusted relationships.<br /><span className="text-teal">Meaningful work.</span></>}
        aside="We work with leading businesses and growing enterprises to solve real challenges, build capabilities and create long-term value."
      />
      <Section label="Client relationships">
        <div className={wrap}>
          <div className="rounded-2xl bg-paper p-6 text-ink sm:p-8">
            <h2 className={label}><span aria-hidden="true" className="h-0.5 w-6 bg-red" />Client Relationships</h2>
            {/* TODO(client): use the official client logos once each client has given permission. */}
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-ink/20">
              {clients.map((c) => (
                <li key={c.name} className="flex justify-center">
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 text-2xl font-extrabold transition-colors hover:text-red">
                    {c.name}<ArrowUpRight size={20} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section label="Selected work" className="py-14 sm:py-16">
        <div className={wrap}>
          <h2 className={label}><span aria-hidden="true" className="h-0.5 w-6 bg-teal" />Selected Work</h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {work.map((w, i) => (
              <li key={w.title}>
                <Reveal delay={i * 0.08} className="h-full">
                  <Link href={`/contact?type=${encodeURIComponent(w.inquiry)}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition duration-300 hover:-translate-y-1 hover:border-teal">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image src={w.image} alt={w.alt} fill sizes="(min-width:768px) 380px, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                      <span className="absolute left-3 top-3 rounded-full bg-bg/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">Concept visual</span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-lg font-bold">{w.title}</h3>
                      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{w.text}</p>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal">Discuss a project <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
