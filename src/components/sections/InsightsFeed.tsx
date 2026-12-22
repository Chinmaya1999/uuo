import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { connection } from "next/server";
import { getDb } from "@/lib/portal/store";
import { fmtLongDate } from "@/lib/portal/dates";
import { Button } from "@/components/ui/Button";
import { h3 } from "@/components/ui/Section";

export async function publishedArticles() {
  await connection(); // read at request time, not build time
  return (await getDb()).articles
    .filter((a) => a.status === "published")
    .sort((a, b) => b.publishedOn.localeCompare(a.publishedOn) || b.createdAt.localeCompare(a.createdAt));
}

/** Live list of published articles, managed from the admin portal. */
export async function InsightsFeed({ limit }: { limit?: number }) {
  const all = await publishedArticles();
  const list = limit ? all.slice(0, limit) : all;
  if (list.length === 0) {
    return (
      <div className="max-w-xl">
        <h2 className="text-2xl font-bold">No articles published yet</h2>
        <p className="mt-3 text-muted">News and articles will appear here. In the meantime, you can reach us through the contact page.</p>
        <div className="mt-6"><Button href="/contact" variant="teal" arrow>Contact us</Button></div>
      </div>
    );
  }
  return (
    <>
      <ul className="grid gap-6 md:grid-cols-2">
        {list.map((p) => (
          <li key={p.id}>
            <Link href={`/insights/${p.slug}`} className="group block h-full rounded-2xl border border-line bg-card p-6 transition hover:border-white/50">
              <p className="text-sm font-semibold text-teal">{p.category} · {fmtLongDate(p.publishedOn)}</p>
              <h2 className={`${h3} mt-2`}>{p.title}</h2>
              <p className="mt-2 text-muted">{p.excerpt}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange">Read article <ArrowRight size={16} aria-hidden="true" className="transition group-hover:translate-x-1" /></span>
            </Link>
          </li>
        ))}
      </ul>
      {limit && all.length > limit && <div className="mt-8"><Button href="/insights" variant="teal" arrow>All articles</Button></div>}
    </>
  );
}
