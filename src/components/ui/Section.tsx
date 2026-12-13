import type { ReactNode } from "react";

const tones = {
  base: "bg-bg",
  surface: "bg-surface",
  paper: "bg-paper text-ink",
};

export function Section({ tone = "base", className = "", id, children, label }: { tone?: keyof typeof tones; className?: string; id?: string; children: ReactNode; label?: string }) {
  return (
    <section id={id} aria-label={label} className={`${tones[tone]} ${className}`}>
      {children}
    </section>
  );
}

export const wrap = "w-full px-5 sm:px-8 lg:px-12 2xl:px-20";
export const pad = "py-16 sm:py-20";
export const h1 = "text-[clamp(2.1rem,5vw,3.6rem)] font-extrabold leading-[1.1]";
export const h2 = "text-[clamp(1.6rem,3vw,2.2rem)] font-bold leading-tight";
export const h3 = "text-xl font-bold leading-snug";
export const lead = "text-lg leading-relaxed text-muted";

/** Plain section heading: small label, title, optional intro. */
export function SectionHead({ label, title, intro, className = "" }: { label?: string; title: string; intro?: string; className?: string }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      {label && <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-orange">{label}</p>}
      <h2 className={h2}>{title}</h2>
      {intro && <p className={`${lead} mt-3`}>{intro}</p>}
    </div>
  );
}
