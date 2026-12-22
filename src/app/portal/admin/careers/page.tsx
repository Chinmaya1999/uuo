import Link from "next/link";
import { requireAdmin } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { APP_STATUSES, statusInfo } from "@/lib/portal/careers";
import { fmtStamp } from "@/lib/portal/dates";
import { deleteApplication, emailApplicant, updateApplication } from "../../actions/careers";
import { ActionForm } from "../../components/ActionForm";
import { CareersTabs } from "../../components/CareersTabs";
import { ConfirmButton } from "../../components/Confirm";
import { Badge, Card, Empty, Field, PageHeader, btnDanger, btnGhost, btnPrimary, inputCls } from "../../components/ui";

export const metadata = { title: "Applications" };

export default async function Applications({ searchParams }: { searchParams: Promise<{ job?: string; status?: string }> }) {
  await requireAdmin();
  const { job, status } = await searchParams;
  const db = await getDb();
  const apps = db.applications.filter((a) => (!job || a.jobId === job) && (!status || a.status === status));
  const fresh = db.applications.filter((a) => a.status === "new").length;

  return (
    <>
      <PageHeader title="Careers" sub={`${db.applications.length} application(s)${fresh ? ` · ${fresh} new` : ""}. People apply from the Careers page of the website.`} actions={<Link href="/portal/admin/careers/openings/new" className={btnPrimary}>Create opening</Link>} />
      <CareersTabs active="applications" />

      <form className="mb-4 flex flex-wrap gap-2">
        <select name="job" defaultValue={job ?? ""} className={`${inputCls} max-w-xs`} aria-label="Filter by opening">
          <option value="">All openings</option>
          {db.jobs.map((j) => <option key={j.id} value={j.id}>{j.title}</option>)}
        </select>
        <select name="status" defaultValue={status ?? ""} className={`${inputCls} max-w-44`} aria-label="Filter by status">
          <option value="">Any status</option>
          {APP_STATUSES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
        </select>
        <button className={btnGhost}>Filter</button>
      </form>

      {apps.length === 0 ? <Card><Empty>{db.applications.length ? "No applications match." : "No applications yet. They appear here when someone applies on the website."}</Empty></Card> : (
        <div className="space-y-3">
          {apps.map((a) => {
            const st = statusInfo(a.status);
            return (
              <details key={a.id} className="group rounded-2xl border border-white/15 bg-card" open={a.status === "new" && apps.length <= 3}>
                <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 p-4">
                  <span><b>{a.name}</b> <span className="text-muted">· {a.jobTitle}</span><span className="block text-xs text-muted">{a.email} · {fmtStamp(a.createdAt)}</span></span>
                  <Badge tone={st.tone}>{st.label}</Badge>
                </summary>
                <div className="grid gap-6 border-t border-white/10 p-4 lg:grid-cols-2">
                  <div className="space-y-2 text-sm">
                    <p><span className="text-muted">Email:</span> <a href={`mailto:${a.email}?subject=${encodeURIComponent(`Your application for ${a.jobTitle}`)}`} className="text-teal hover:underline">{a.email}</a></p>
                    {a.phone && <p><span className="text-muted">Phone:</span> <a href={`tel:${a.phone.replace(/[^+\d]/g, "")}`} className="text-teal hover:underline">{a.phone}</a></p>}
                    {a.link && <p><span className="text-muted">Link:</span> <a href={a.link} target="_blank" rel="noopener noreferrer" className="break-all text-teal hover:underline">{a.link}</a></p>}
                    <p><span className="text-muted">Resume:</span> {a.resumeFile ? <a href={`/portal/admin/careers/resume/${a.id}`} className="text-teal hover:underline">Download {a.resumeName || "resume"}</a> : "Not uploaded"}</p>
                    {a.note && <p className="whitespace-pre-line rounded-lg bg-white/5 p-3 text-muted">{a.note}</p>}
                    <ActionForm action={updateApplication} submit="Save status" className="pt-2" submitClass={btnGhost}>
                      <input type="hidden" name="id" value={a.id} />
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Field label="Status"><select name="status" defaultValue={a.status} className={inputCls}>{APP_STATUSES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}</select></Field>
                        <Field label="Internal notes"><input name="adminNotes" defaultValue={a.adminNotes} maxLength={2000} className={inputCls} placeholder="Only visible to admins" /></Field>
                      </div>
                    </ActionForm>
                  </div>
                  <div>
                    <p className="mb-2 text-sm font-semibold">Contact {a.name.split(" ")[0]}</p>
                    <ActionForm action={emailApplicant} submit="Send email" resetOnSuccess className="space-y-3">
                      <input type="hidden" name="id" value={a.id} />
                      <Field label="Subject"><input name="subject" required defaultValue={`Your application for ${a.jobTitle}`} maxLength={150} className={inputCls} /></Field>
                      <Field label="Message" hint="Sent from your company address. Replies come back to you."><textarea name="message" required rows={5} maxLength={4000} className={inputCls} /></Field>
                    </ActionForm>
                    <form action={deleteApplication} className="mt-4">
                      <input type="hidden" name="id" value={a.id} />
                      <ConfirmButton message="Delete this application and its resume? This cannot be undone." className={btnDanger}>Delete application</ConfirmButton>
                    </form>
                  </div>
                </div>
              </details>
            );
          })}
        </div>
      )}
    </>
  );
}
