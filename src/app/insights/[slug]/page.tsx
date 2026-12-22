import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Section, pad, wrap } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { publishedArticles } from "@/components/sections/InsightsFeed";
import { fmtLongDate } from "@/lib/portal/dates";
import { pageMeta } from "@/lib/seo";

async function find(slug: string) {
  return (await publishedArticles()).find((a) => a.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = await find((await params).slug);
  if (!a) return { title: "Article not found", robots: { index: false } };
  return pageMeta(a.title, a.excerpt, `/insights/${a.slug}`);
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const a = await find((await params).slug);
  if (!a) notFound();
  const paras = a.body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return (
    <>
      <PageHero crumbs={[{ label: "Insights", href: "/insights" }, { label: a.title }]} eyebrow={a.category} title={a.title}
        intro={[fmtLongDate(a.publishedOn), a.author && `By ${a.author}`].filter(Boolean).join(" · ")} />
      <Section className={pad} label="Article">
        <article className={`${wrap} max-w-3xl space-y-5 leading-relaxed text-muted`}>
          {paras.map((p, i) => <p key={i} className="whitespace-pre-line">{p}</p>)}
          <div className="pt-6"><Button href="/insights" variant="teal" arrow>More articles</Button></div>
        </article>
      </Section>
    </>
  );
}
