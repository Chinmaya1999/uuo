import { InsightsSection } from "@/components/sections/InsightsSection";
import { publishedArticles } from "@/components/sections/InsightsFeed";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata() {
  const base = pageMeta("Insights & News", "News, articles and insights from UUO Innovation Private Limited on technology, products, sourcing and business.", "/insights");
  // An empty list page is thin content: keep it out of search results until there are articles.
  return (await publishedArticles()).length ? base : { ...base, robots: { index: false, follow: true } };
}

export default function Insights() {
  return <InsightsSection />;
}
