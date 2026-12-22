import { PageHero } from "@/components/ui/PageHero";
import { Section, pad, wrap } from "@/components/ui/Section";
import { InsightsFeed } from "./InsightsFeed";

const topics = ["Articles", "Company news", "Technology insights", "Product updates", "Business articles"];

export function InsightsSection({ home = false }: { home?: boolean }) {
  return (
    <>
      <PageHero crumbs={home ? undefined : [{ label: "Insights" }]} eyebrow="Insights" title={<>News and <span className="text-teal">ideas.</span></>} intro="News and articles from UUO Innovation and its businesses.">
        <ul aria-label="Topics" className="mt-8 flex flex-wrap gap-2">
          {topics.map((t) => <li key={t} className="rounded-full border border-line px-4 py-2 text-sm text-muted">{t}</li>)}
        </ul>
      </PageHero>
      <Section tone="surface" className={pad}>
        <div className={wrap}>
          <InsightsFeed limit={home ? 4 : undefined} />
        </div>
      </Section>
    </>
  );
}
