import Image from "next/image";
import { Box, Code2, Layers } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";
import { Section, h1, wrap } from "@/components/ui/Section";

const pillars = [
  { icon: Code2, color: "text-red", lines: ["Technology", "& Solutions"] },
  { icon: Box, color: "text-teal", lines: ["Product", "Businesses"] },
  { icon: Layers, color: "text-orange", lines: ["Business", "Development"] },
];

export function Hero() {
  return (
    <section className="relative isolate -mt-16 flex min-h-[100svh] flex-col overflow-hidden pt-16 lg:-mt-20 lg:pt-20">
      <div className="absolute inset-0 -z-10">
        <Image src="/images/universe/home.jpg" alt="Curved glass headquarters carrying the UUO logo at dusk" fill priority quality={85} sizes="(max-width:1023px) 200vw, 100vw" className="object-cover object-[62%_50%] lg:object-right" />
        <div className="absolute inset-0 bg-bg/55 lg:bg-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/90 to-transparent" />
      </div>

      <div className={`${wrap} flex flex-1 flex-col justify-center py-10`}>
        <p className="rise text-xs font-bold uppercase tracking-[0.3em] text-orange">Innovation without boundaries</p>
        <h1 className={`${h1} mt-4 max-w-2xl sm:!text-[clamp(2.6rem,5.2vw,4.1rem)]`}>
          <span className="rise block [animation-delay:100ms]">We build what moves business forward.</span>
          <span className="rise block [animation-delay:250ms]"><span className="text-red">Ideas</span> <span className="text-teal">into</span> <span className="text-orange">reality.</span></span>
        </h1>
        <p className="rise mt-6 max-w-md text-lg leading-relaxed text-white/85 [animation-delay:380ms]">
          A multi-business innovation company creating technology, products and experiences for a changing world.
        </p>
        <div className="rise mt-8 flex flex-col gap-3 [animation-delay:480ms] sm:flex-row">
          <Button href="/businesses" arrow>Explore Our Universe</Button>
          <Button href="/contact" variant="outline">Let&apos;s Build Together</Button>
        </div>
        <a href="#capabilities" className="mt-10 hidden w-fit items-center gap-3 text-[11px] font-bold uppercase tracking-[0.25em] text-white/70 hover:text-white lg:flex">
          <span aria-hidden="true" className="h-8 w-px bg-white [animation:cue_2.2s_ease-in-out_infinite]" />Scroll to explore
        </a>
      </div>

      <div id="capabilities" className={`${wrap} scroll-mt-24 pb-10`}>
        <div aria-hidden="true" className="flex h-[3px] w-24"><span className="w-1/2 bg-red" /><span className="w-1/2 bg-orange" /></div>
        <ul className="mt-6 grid gap-5 sm:grid-cols-3 sm:divide-x sm:divide-line lg:max-w-3xl">
          {pillars.map(({ icon: Icon, color, lines }, i) => (
            <li key={lines[0]} className="sm:px-6 sm:first:pl-0">
              <Reveal delay={i * 0.08} className="flex items-center gap-4">
                <Icon size={32} strokeWidth={1.5} className={color} aria-hidden="true" />
                <span className="font-bold leading-snug">{lines[0]}<br />{lines[1]}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <Section tone="surface" className="border-t border-line py-14 sm:py-16" label="Contact">
      <div className={`${wrap} flex flex-col items-start justify-between gap-6 md:flex-row md:items-center`}>
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Let&apos;s build together</h2>
          <p className="mt-2 text-muted">Partnerships, products, technology, sourcing or corporate gifting. Send us your requirement and we will reply by email.</p>
        </div>
        <Button href="/contact" variant="orange" arrow className="w-full md:w-auto">Send an enquiry</Button>
      </div>
    </Section>
  );
}
