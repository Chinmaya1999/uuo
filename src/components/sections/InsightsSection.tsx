import { PageHero } from "@/components/ui/PageHero";
import { Section, h3, pad, wrap } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { posts } from "@/data/posts";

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
          {posts.length === 0 ? (
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold">No articles published yet</h2>
              <p className="mt-3 text-muted">News and articles will appear here. In the meantime, you can reach us through the contact page.</p>
              <div className="mt-6"><Button href="/contact" variant="teal" arrow>Contact us</Button></div>
            </div>
          ) : (
            <ul className="grid gap-6 md:grid-cols-2">
              {posts.map((p) => (
                <li key={p.slug} className="rounded-2xl border border-line bg-card p-6">
                  <p className="text-sm font-semibold text-teal">{p.category} · {p.date}</p>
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
