import { Section, wrap } from "@/components/ui/Section";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Privacy Policy", "How UUO Innovation handles information submitted through this website.", "/privacy");
export default function Privacy() {
  return (
    <Section className="py-16 sm:py-20">
      <div className={`${wrap} max-w-3xl space-y-5 text-muted`}>
        <h1 className="text-3xl font-bold sm:text-4xl">Privacy Policy</h1>
        {/* TODO(legal): replace with a policy reviewed by counsel before launch. */}
        <p>This page is a placeholder. A full privacy policy, reviewed by the company&apos;s legal advisers, must be added before this website goes live.</p>
        <p>The inquiry form collects the details you enter (name, email, company, country, phone and message) solely to respond to your inquiry.</p>
      </div>
    </Section>
  );
}
