"use client";
import { useState } from "react";
import { contactSchema, inquiryTypes, type ContactInput } from "@/lib/contact-schema";

type Errors = Partial<Record<keyof ContactInput, string>>;
type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const field = "w-full min-h-12 w-full rounded-md border border-ink/30 bg-white px-4 py-3 text-base outline-none transition-colors focus:border-ink aria-[invalid=true]:border-brand";

function Field({ name, label, error, type = "text", required = true, autoComplete }: { name: string; label: string; error?: string; type?: string; required?: boolean; autoComplete?: string }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">{label}{required && " *"}</label>
      <input id={name} name={name} type={type} autoComplete={autoComplete} aria-invalid={!!error} aria-describedby={error ? `${name}-err` : undefined} className={field} />
      {error && <p id={`${name}-err`} className="mt-1 text-sm text-brand-dark">{error}</p>}
    </div>
  );
}

export function ContactForm({ defaultType = "" }: { defaultType?: string }) {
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
      form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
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
      <div role="status" className="rounded-lg border border-line bg-mist p-8">
        <h2 className="text-2xl font-bold">Message received.</h2>
        <p className="mt-4 text-ink/70">Thank you — your inquiry was submitted and our team will get back to you.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 md:grid-cols-2">
      <Field error={errors.fullName} name="fullName" label="Full name" autoComplete="name" />
      <Field error={errors.email} name="email" label="Business email" type="email" autoComplete="email" />
      <Field error={errors.company} name="company" label="Company name" autoComplete="organization" />
      <Field error={errors.country} name="country" label="Country" autoComplete="country-name" />
      <Field error={errors.phone} name="phone" label="Phone number" type="tel" required={false} autoComplete="tel" />
      <div>
        <label htmlFor="inquiryType" className="mb-1.5 block text-sm font-medium">Inquiry type *</label>
        <select id="inquiryType" name="inquiryType" defaultValue={defaultType} aria-invalid={!!errors.inquiryType} aria-describedby={errors.inquiryType ? "inquiryType-err" : undefined} className={field}>
          <option value="" disabled>Select…</option>
          {inquiryTypes.map((t) => <option key={t}>{t}</option>)}
        </select>
        {errors.inquiryType && <p id="inquiryType-err" className="mt-1 text-sm text-brand-dark">{errors.inquiryType}</p>}
      </div>
      <div className="md:col-span-2">
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Message *</label>
        <textarea id="message" name="message" rows={5} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} className={field} />
        {errors.message && <p id="message-err" className="mt-1 text-sm text-brand-dark">{errors.message}</p>}
      </div>
      {/* honeypot */}
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="md:col-span-2">
        <button type="submit" disabled={state.kind === "sending"} className="min-h-12 rounded-md w-full sm:w-auto bg-brand px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-50">
          {state.kind === "sending" ? "Sending…" : "Send inquiry"}
        </button>
        {state.kind === "error" && <p role="alert" className="mt-4 text-brand-dark">{state.message}</p>}
      </div>
    </form>
  );
}
