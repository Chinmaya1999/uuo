import { Section, wrap } from "@/components/ui/Section";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Terms & Conditions", "Terms of use for the UUO Innovation website.", "/terms");
export default function Terms() {
  return (
    <Section className="py-16 sm:py-20">
      <div className={`${wrap} max-w-3xl space-y-5 text-muted`}>
        <h1 className="text-3xl font-bold sm:text-4xl">Terms &amp; Conditions</h1>
        {/* TODO(legal): replace with terms reviewed by counsel before launch. */}
        <p>This page is a placeholder. Terms and conditions, reviewed by the company&apos;s legal advisers, must be added before this website goes live.</p>
      </div>
    </Section>
  );
}
