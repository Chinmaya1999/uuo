import { PageHero } from "@/components/ui/PageHero";
import { Section, h3, pad, wrap } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { posts } from "@/data/posts";
import { pageMeta } from "@/lib/seo";

const base = pageMeta("Insights & News", "News, articles and insights from UUO Innovation Private Limited on product design, sourcing and manufacturing.", "/insights");
// An empty list page is thin content: keep it out of search results until there are articles.
export const metadata = posts.length ? base : { ...base, robots: { index: false, follow: true } };

export default function Insights() {
  return (
    <>
      <PageHero crumbs={[{ label: "Insights" }]} title="Insights" intro="News and articles from UUO Innovation and its businesses." />
      <Section tone="mist" className={pad}>
        <div className={wrap}>
          {posts.length === 0 ? (
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold">No articles published yet</h2>
              <p className="mt-3 text-muted">News and articles will appear here. In the meantime, you can reach us through the contact page.</p>
              <div className="mt-6"><Button href="/contact">Contact us</Button></div>
            </div>
          ) : (
            <ul className="grid gap-6 md:grid-cols-2">
              {posts.map((p) => (
                <li key={p.slug} className="rounded-lg border border-line bg-white p-6">
                  <p className="text-sm font-semibold text-brand">{p.category} · {p.date}</p>
                  <h2 className={`${h3} mt-2`}>{p.title}</h2>
                  <p className="mt-2 text-muted">{p.excerpt}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Section>
    </>
  );
}
