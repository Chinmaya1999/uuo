"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };
const field = "w-full min-h-12 rounded-md border border-ink/25 bg-white px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-ink/60 focus:border-ink aria-[invalid=true]:border-red";

export function JobApplyForm({ jobId, jobTitle }: { jobId: string; jobTitle: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const file = fd.get("resume");
    if (file instanceof File && file.size > 2 * 1024 * 1024) { setErrors({ resume: "2 MB maximum" }); return; }
    if (file instanceof File && file.size === 0) fd.delete("resume");
    setErrors({});
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/careers/apply", { method: "POST", body: fd });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.fieldErrors) setErrors(json.fieldErrors);
        setState({ kind: "error", message: json.error ?? "Something went wrong. Please try again." });
        return;
      }
      form.reset();
      setState({ kind: "sent" });
    } catch {
      setState({ kind: "error", message: "Network error — your application was not sent. Please try again." });
    }
  }

  if (state.kind === "sent") {
    return (
      <div role="status" className="rounded-lg border border-ink/15 bg-white p-8">
        <h3 className="text-2xl font-bold">Application received.</h3>
        <p className="mt-4 text-ink/70">Thank you for applying for {jobTitle}. We have emailed you a confirmation, and our team will contact you if your profile matches.</p>
      </div>
    );
  }

  const err = (k: string) => errors[k] && <p id={`${k}-err`} className="mt-1 text-sm text-red">{errors[k]}</p>;
  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <input type="hidden" name="jobId" value={jobId} />
      <div><label htmlFor="name" className="sr-only">Full name</label><input id="name" name="name" required placeholder="Full Name *" autoComplete="name" aria-invalid={!!errors.name} className={field} />{err("name")}</div>
      <div><label htmlFor="email" className="sr-only">Email</label><input id="email" name="email" type="email" required placeholder="Email Address *" autoComplete="email" aria-invalid={!!errors.email} className={field} />{err("email")}</div>
      <div><label htmlFor="phone" className="sr-only">Phone</label><input id="phone" name="phone" type="tel" placeholder="Phone Number" autoComplete="tel" aria-invalid={!!errors.phone} className={field} />{err("phone")}</div>
      <div><label htmlFor="link" className="sr-only">LinkedIn or portfolio link</label><input id="link" name="link" type="url" placeholder="LinkedIn / portfolio link (optional)" aria-invalid={!!errors.link} className={field} />{err("link")}</div>
      <div className="sm:col-span-2">
        <label htmlFor="resume" className="mb-1 block text-sm font-medium">Resume (PDF, DOC or DOCX, up to 2 MB)</label>
        <input id="resume" name="resume" type="file" accept=".pdf,.doc,.docx,application/pdf" aria-invalid={!!errors.resume} className={`${field} file:mr-4 file:rounded file:border-0 file:bg-ink file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-white`} />
        {err("resume")}
      </div>
      <div className="sm:col-span-2"><label htmlFor="note" className="sr-only">Cover note</label><textarea id="note" name="note" rows={4} maxLength={2000} placeholder="Why this role? Anything you would like us to know (optional)" className={field} /></div>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={state.kind === "sending"} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-orange px-8 py-3 text-base font-bold text-ink transition hover:brightness-110 disabled:opacity-50">
          {state.kind === "sending" ? "Sending…" : <>Apply now <ArrowRight size={18} aria-hidden="true" /></>}
        </button>
        {state.kind === "error" && <p role="alert" className="mt-4 text-red">{state.message}</p>}
      </div>
    </form>
  );
}
