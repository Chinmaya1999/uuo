import { InsightsSection } from "@/components/sections/InsightsSection";
import { posts } from "@/data/posts";
import { pageMeta } from "@/lib/seo";

const base = pageMeta("Insights & News", "News, articles and insights from UUO Innovation Private Limited on technology, products, sourcing and business.", "/insights");
// An empty list page is thin content: keep it out of search results until there are articles.
export const metadata = posts.length ? base : { ...base, robots: { index: false, follow: true } };

export default function Insights() {
  return <InsightsSection />;
}
