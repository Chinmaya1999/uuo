import type { ReactNode } from "react";

export const inputCls =
  "w-full rounded-lg border border-white/20 bg-white/[0.04] px-3 py-2.5 text-[15px] text-white placeholder:text-white/40 focus:border-teal focus:outline-none disabled:opacity-50 [color-scheme:dark]";
export const labelCls = "mb-1.5 block text-[13px] font-medium text-muted";
export const btnPrimary =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-red px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60";
export const btnGhost =
  "inline-flex min-h-9 items-center justify-center gap-2 rounded-full border border-white/30 px-4 py-1.5 text-sm font-medium text-white transition hover:bg-white hover:text-ink disabled:opacity-60";
export const btnDanger =
  "inline-flex min-h-9 items-center justify-center gap-2 rounded-full border border-red/60 px-4 py-1.5 text-sm font-medium text-red transition hover:bg-red hover:text-white";

export function PageHeader({ title, sub, actions }: { title: string; sub?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
        {sub && <p className="mt-1 max-w-2xl text-sm text-muted">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Card({ title, children, className = "", action }: { title?: string; children: ReactNode; className?: string; action?: ReactNode }) {
  return (
    <section className={`rounded-2xl border border-white/15 bg-card p-5 ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="text-base font-semibold">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function Stat({ label, value, hint, tone }: { label: string; value: ReactNode; hint?: string; tone?: "red" | "teal" | "orange" }) {
  const bar = tone === "red" ? "bg-red" : tone === "orange" ? "bg-orange" : "bg-teal";
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-card p-5">
      <span className={`absolute inset-y-0 left-0 w-1 ${bar}`} aria-hidden="true" />
      <p className="text-[13px] text-muted">{label}</p>
      <p className="mt-1 font-heading text-3xl font-bold">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

const tones: Record<string, string> = {
  teal: "bg-teal/15 text-teal", red: "bg-red/15 text-red", amber: "bg-orange/15 text-orange", gray: "bg-white/10 text-muted",
};
export function Badge({ tone = "gray", children }: { tone?: string; children: ReactNode }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${tones[tone] ?? tones.gray}`}>{children}</span>;
}

export function Field({ label, children, hint, className = "" }: { label: string; children: ReactNode; hint?: string; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className={labelCls}>{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-xl border border-dashed border-white/20 px-4 py-8 text-center text-sm text-muted">{children}</p>;
}

/** Horizontally scrollable table wrapper. */
export function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead>
          <tr className="border-b border-white/15 text-xs uppercase tracking-wide text-muted">
            {head.map((h) => <th key={h} className="px-3 py-2 font-medium">{h}</th>)}
          </tr>
        </thead>
        <tbody className="[&>tr]:border-b [&>tr]:border-white/10 [&_td]:px-3 [&_td]:py-3 [&_td]:align-top">{children}</tbody>
      </table>
    </div>
  );
}
