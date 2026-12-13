import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Reveal } from "@/components/animations/Reveal";
import { Process } from "@/components/sections/Process";
import { Section, wrap } from "@/components/ui/Section";
import { accentHover, accentText } from "@/data/accents";
import { services } from "@/data/services";

export function SolutionsSection({ home = false }: { home?: boolean }) {
  return (
    <>
      <PageHero
        crumbs={home ? undefined : [{ label: "Solutions" }]}
        eyebrow="Our Solutions"
        title={<>Technology, products and business solutions <span className="text-red">for what&apos;s next.</span></>}
        intro="A comprehensive suite of capabilities to build, modernize and grow businesses in a digital world."
        image="/images/universe/solutions.jpg"
      />
      <Section label="Solutions" className="pb-20">
        <ul className={`${wrap} grid gap-4 sm:grid-cols-2 lg:grid-cols-3`}>
          {services.map((s, i) => (
            <li key={s.slug}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <Link href={`/solutions/${s.slug}`} className={`group flex h-full flex-col rounded-2xl border border-line bg-card/80 p-6 transition duration-300 hover:-translate-y-1 ${accentHover[s.accent]}`}>
                  <ServiceIcon service={s} />
                  <h2 className="mt-4 text-xl font-bold leading-snug">{s.title}</h2>
                  <p className="mt-2 flex-1 leading-relaxed text-muted">{s.summary}</p>
                  <ArrowRight size={20} aria-hidden="true" className={`mt-4 self-end transition-transform group-hover:translate-x-1 ${accentText[s.accent]}`} />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
      <Process />
    </>
  );
}
