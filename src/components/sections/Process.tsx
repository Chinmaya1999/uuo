import { Section, SectionHead, pad, wrap } from "@/components/ui/Section";

const steps = [
  ["Brief", "You tell us what you want to build, source or customize."],
  ["Plan", "We agree scope, timelines and quantities."],
  ["Develop", "Design, samples and approvals with the right team."],
  ["Produce", "Build or manufacture with quality checks."],
  ["Deliver", "Launch or shipment, and support afterwards."],
];

export function Process({ title = "How we work" }: { title?: string }) {
  return (
    <Section tone="surface" className={pad} label={title}>
      <div className={wrap}>
        <SectionHead title={title} />
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(([t, d], i) => (
            <li key={t} className="rounded-xl border border-line bg-bg p-5">
              <span className="text-sm font-bold text-red">0{i + 1}</span>
              <h3 className="mt-2 text-lg font-bold">{t}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-muted">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
