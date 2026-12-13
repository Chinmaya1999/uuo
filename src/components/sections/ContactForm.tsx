"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { contactSchema, inquiryTypes, type ContactInput } from "@/lib/contact-schema";

type Errors = Partial<Record<keyof ContactInput, string>>;
type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const field = "w-full min-h-12 rounded-md border border-ink/25 bg-white px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-ink/60 focus:border-ink aria-[invalid=true]:border-red";

/** Visually the label is the placeholder; it stays in the DOM for screen readers. */
function Field({ name, label, error, type = "text", required = false, autoComplete }: { name: string; label: string; error?: string; type?: string; required?: boolean; autoComplete?: string }) {
  return (
    <div>
      <label htmlFor={name} className="sr-only">{label}</label>
      <input id={name} name={name} type={type} required={required} placeholder={required ? `${label} *` : label} autoComplete={autoComplete} aria-invalid={!!error} aria-describedby={error ? `${name}-err` : undefined} className={field} />
      {error && <p id={`${name}-err`} className="mt-1 text-sm text-red">{error}</p>}
    </div>
  );
}

/** `careers` turns the form into a job application: the enquiry type is fixed. */
export function ContactForm({ defaultType = "", careers = false }: { defaultType?: string; careers?: boolean }) {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const i of parsed.error.issues) errs[i.path[0] as keyof ContactInput] ??= i.message;
      setErrors(errs);
      requestAnimationFrame(() => form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
      return;
    }
    setErrors({});
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.fieldErrors) setErrors(json.fieldErrors);
        setState({ kind: "error", message: json.error ?? "Something went wrong. Please try again." });
        return;
      }
      form.reset();
      setState({ kind: "sent" });
    } catch {
      setState({ kind: "error", message: "Network error — your message was not sent. Please try again." });
    }
  }

  if (state.kind === "sent") {
    return (
      <div role="status" className="rounded-lg border border-ink/15 bg-white p-8">
        <h3 className="text-2xl font-bold">Message received.</h3>
        <p className="mt-4 text-ink/70">Thank you — your message was submitted and our team will get back to you.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <Field error={errors.fullName} name="fullName" label="Full Name" required autoComplete="name" />
      <Field error={errors.company} name="company" label="Company / Organization" autoComplete="organization" />
      <Field error={errors.email} name="email" label="Email Address" type="email" required autoComplete="email" />
      <Field error={errors.phone} name="phone" label="Phone Number" type="tel" autoComplete="tel" />
      {careers ? <input type="hidden" name="inquiryType" value="Careers" /> : (
      <div className="sm:col-span-2">
        <label htmlFor="inquiryType" className="sr-only">Enquiry type</label>
        <select id="inquiryType" name="inquiryType" required defaultValue={defaultType} aria-invalid={!!errors.inquiryType} aria-describedby={errors.inquiryType ? "inquiryType-err" : undefined} className={field}>
          <option value="" disabled>Enquiry Type *</option>
          {inquiryTypes.map((t) => <option key={t}>{t}</option>)}
        </select>
        {errors.inquiryType && <p id="inquiryType-err" className="mt-1 text-sm text-red">{errors.inquiryType}</p>}
      </div>
      )}
      <div className="sm:col-span-2">
        <label htmlFor="message" className="sr-only">{careers ? "About you" : "Your requirement"}</label>
        <textarea id="message" name="message" rows={5} required placeholder={careers ? "The kind of work you want, and a link to your CV or portfolio *" : "Tell us about your requirement *"} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} className={field} />
        {errors.message && <p id="message-err" className="mt-1 text-sm text-red">{errors.message}</p>}
      </div>
      {/* honeypot */}
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={state.kind === "sending"} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-orange px-8 py-3 text-base font-bold text-ink transition hover:brightness-110 disabled:opacity-50">
          {state.kind === "sending" ? "Sending…" : <>{careers ? "Send Application" : "Submit Enquiry"} <ArrowRight size={18} aria-hidden="true" /></>}
        </button>
        {state.kind === "error" && <p role="alert" className="mt-4 text-red">{state.message}</p>}
      </div>
    </form>
  );
}
