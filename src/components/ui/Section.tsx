import type { ReactNode } from "react";

const tones = {
  white: "bg-white text-ink",
  mist: "bg-mist text-ink",
  navy: "bg-navy text-white on-dark",
};

export function Section({ tone = "white", className = "", id, children, label }: { tone?: keyof typeof tones; className?: string; id?: string; children: ReactNode; label?: string }) {
  return (
    <section id={id} aria-label={label} className={`${tones[tone]} ${className}`}>
      {children}
    </section>
  );
}

export const wrap = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";
export const pad = "py-16 sm:py-20";
export const h1 = "text-[clamp(2.1rem,5vw,3.75rem)] font-extrabold leading-[1.08]";
export const h2 = "text-[clamp(1.6rem,3vw,2.35rem)] font-bold leading-tight";
export const h3 = "text-xl font-bold leading-snug";
export const lead = "text-lg leading-relaxed text-muted [.on-dark_&]:text-white/75";

/** Plain section heading: small label, title, optional intro. */
export function SectionHead({ label, title, intro, className = "" }: { label?: string; title: string; intro?: string; className?: string }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      {label && <p className="mb-2 text-sm font-semibold text-brand [.on-dark_&]:text-white/70">{label}</p>}
      <h2 className={h2}>{title}</h2>
      {intro && <p className={`${lead} mt-3`}>{intro}</p>}
    </div>
  );
}
