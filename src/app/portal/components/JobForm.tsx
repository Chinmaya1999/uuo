import { JOB_TYPES } from "@/lib/portal/careers";
import type { ActionState, Job } from "@/lib/portal/types";
import { ActionForm } from "./ActionForm";
import { Card, Field, inputCls } from "./ui";

export function JobForm({ action, job, submit }: { action: (fd: FormData) => Promise<ActionState>; job?: Job; submit: string }) {
  return (
    <ActionForm action={action} submit={submit}>
      {job && <input type="hidden" name="id" value={job.id} />}
      <Card>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Job title" className="sm:col-span-2"><input name="title" required maxLength={100} defaultValue={job?.title} placeholder="e.g. Sourcing Executive" className={inputCls} /></Field>
          <Field label="Department"><input name="department" required defaultValue={job?.department} list="job-depts" className={inputCls} /></Field>
          <Field label="Location"><input name="location" defaultValue={job?.location ?? "Bengaluru"} className={inputCls} /></Field>
          <Field label="Job type"><select name="type" defaultValue={job?.type ?? "Full-time"} className={inputCls}>{JOB_TYPES.map((t) => <option key={t}>{t}</option>)}</select></Field>
          <Field label="Experience"><input name="experience" defaultValue={job?.experience} placeholder="e.g. 2–4 years, or Freshers welcome" className={inputCls} /></Field>
          <Field label="About the role" className="sm:col-span-2"><textarea name="description" required rows={7} maxLength={6000} defaultValue={job?.description} className={inputCls} /></Field>
          <Field label="Requirements" hint="One per line. Shown as a bullet list." className="sm:col-span-2"><textarea name="requirements" rows={6} maxLength={4000} defaultValue={job?.requirements} className={inputCls} /></Field>
          <Field label="Status" hint="Only open roles appear on the website.">
            <select name="status" defaultValue={job?.status ?? "open"} className={inputCls}><option value="open">Open — visible on the website</option><option value="closed">Closed — hidden</option></select>
          </Field>
        </div>
        <datalist id="job-depts">{["Operations", "Sales", "Marketing", "Design", "Engineering", "Sourcing", "Finance", "HR"].map((d) => <option key={d} value={d} />)}</datalist>
      </Card>
    </ActionForm>
  );
}
