import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Briefcase, Clock, MapPin } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, pad, wrap } from "@/components/ui/Section";
import { JobApplyForm } from "@/components/sections/JobApplyForm";
import { getDb } from "@/lib/portal/store";
import { pageMeta } from "@/lib/seo";

async function findJob(slug: string) {
  await connection();
  return (await getDb()).jobs.find((j) => j.slug === slug && j.status === "open");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const job = await findJob((await params).slug);
  if (!job) return { title: "Position closed", robots: { index: false } };
  return pageMeta(`${job.title} — Careers`, job.description.slice(0, 155), `/careers/${job.slug}`);
}

export default async function JobPage({ params }: { params: Promise<{ slug: string }> }) {
  const job = await findJob((await params).slug);
  if (!job) notFound();
  const reqs = job.requirements.split("\n").map((r) => r.trim()).filter(Boolean);
  return (
    <>
      <PageHero crumbs={[{ label: "Careers", href: "/careers" }, { label: job.title }]} eyebrow={job.department} title={job.title}
        intro={[job.location, job.type, job.experience].filter(Boolean).join(" · ")} />
      <Section className={pad} label="Job description">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_28rem]`}>
          <div>
            <p className="mb-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {job.location && <span className="inline-flex items-center gap-1.5"><MapPin size={16} aria-hidden="true" />{job.location}</span>}
              <span className="inline-flex items-center gap-1.5"><Clock size={16} aria-hidden="true" />{job.type}</span>
              {job.experience && <span className="inline-flex items-center gap-1.5"><Briefcase size={16} aria-hidden="true" />{job.experience}</span>}
            </p>
            <h2 className="text-2xl font-bold">About the role</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-muted">{job.description}</p>
            {reqs.length > 0 && (
              <>
                <h2 className="mt-10 text-2xl font-bold">What we are looking for</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted">{reqs.map((r) => <li key={r}>{r}</li>)}</ul>
              </>
            )}
          </div>
          <div id="apply" className="relative h-fit scroll-mt-24 rounded-2xl bg-paper p-6 text-ink [color-scheme:light] sm:p-8">
            <h2 className="mb-5 text-xl font-bold">Apply for this role</h2>
            <JobApplyForm jobId={job.id} jobTitle={job.title} />
          </div>
        </div>
      </Section>
    </>
  );
}
