import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Section, SectionHead, pad, wrap } from "@/components/ui/Section";
import { featuredProducts } from "@/data/ventures";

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
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="block h-full overflow-hidden rounded-xl border border-line bg-surface transition hover:border-white/40">
                <div className="relative aspect-square bg-white">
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
