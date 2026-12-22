import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { requireAdmin } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { statusInfo } from "@/lib/portal/careers";
import { fmtDate } from "@/lib/portal/dates";
import { deleteJob, updateJob } from "../../../../actions/careers";
import { ConfirmButton } from "../../../../components/Confirm";
import { JobForm } from "../../../../components/JobForm";
import { Badge, Card, Empty, PageHeader, btnDanger, btnGhost } from "../../../../components/ui";

export const metadata = { title: "Edit opening" };

export default async function EditJob({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const db = await getDb();
  const job = db.jobs.find((j) => j.id === id);
  if (!job) notFound();
  const apps = db.applications.filter((a) => a.jobId === id);
  return (
    <>
      <PageHeader title={job.title} sub={job.status === "open" ? `Live at ${site.url}/careers/${job.slug}` : "Closed — not visible on the website."}
        actions={<><Link href="/portal/admin/careers/openings" className={btnGhost}>All openings</Link>{job.status === "open" && <a href={`${site.url}/careers/${job.slug}`} target="_blank" rel="noopener noreferrer" className={btnGhost}>View on website</a>}</>} />
      <JobForm action={updateJob} job={job} submit="Save changes" />
      <Card title={`Applicants (${apps.length})`} className="mt-6">
        {apps.length === 0 ? <Empty>No one has applied yet.</Empty> : (
          <ul className="divide-y divide-white/10">
            {apps.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                <span>{a.name} <span className="text-muted">· {a.email} · {fmtDate(a.createdAt.slice(0, 10))}</span></span>
                <Badge tone={statusInfo(a.status).tone}>{statusInfo(a.status).label}</Badge>
              </li>
            ))}
          </ul>
        )}
        <Link href="/portal/admin/careers" className="mt-3 inline-block text-sm text-teal hover:underline">Manage applications</Link>
      </Card>
      <form action={deleteJob} className="mt-6">
        <input type="hidden" name="id" value={job.id} />
        <ConfirmButton message="Delete this opening? Applications already received are kept." className={btnDanger}>Delete opening</ConfirmButton>
      </form>
    </>
  );
}
