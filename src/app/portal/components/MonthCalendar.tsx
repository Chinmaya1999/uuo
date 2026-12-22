import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { daysInMonth, monthLabel, shiftMonth, today, weekday } from "@/lib/portal/dates";
import type { IndiaHoliday } from "@/lib/portal/india-holidays";
import type { Holiday, Leave } from "@/lib/portal/types";

const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const kindTone = { national: "bg-red/20 text-red", company: "bg-teal/20 text-teal", optional: "bg-orange/20 text-orange" } as const;

/** Month grid showing holidays, weekly offs and (optionally) one person's leave. Navigation is via ?month=YYYY-MM. */
export function MonthCalendar({ month, basePath, holidays, weeklyOffs, leaves = [], reference, selected }: {
  month: string; basePath: string; holidays: Holiday[]; weeklyOffs: number[]; leaves?: Leave[];
  /** Indian national / gazetted holidays shown on the grid even when the company does not observe them. Makes holiday dates clickable. */
  reference?: IndiaHoliday[]; selected?: string;
}) {
  const first = `${month}-01`;
  const lead = weekday(first);
  const total = daysInMonth(month);
  const cells: (string | null)[] = [...Array(lead).fill(null), ...Array.from({ length: total }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`)];
  while (cells.length % 7) cells.push(null);
  const hol = new Map(holidays.map((h) => [h.date, h]));
  const ref = new Map((reference ?? []).map((h) => [h.date, h]));
  const clickable = reference !== undefined;
  const t = today();
  const onLeave = (d: string) => leaves.find((l) => (l.status === "approved" || l.status === "pending") && l.from <= d && l.to >= d);

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <Link href={`${basePath}?month=${shiftMonth(month, -1)}`} aria-label="Previous month" className="rounded-lg p-2 hover:bg-white/10"><ChevronLeft size={20} /></Link>
        <h2 className="font-heading text-lg font-semibold">{monthLabel(month)}</h2>
        <Link href={`${basePath}?month=${shiftMonth(month, 1)}`} aria-label="Next month" className="rounded-lg p-2 hover:bg-white/10"><ChevronRight size={20} /></Link>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs text-muted">
        {DOW.map((d) => <div key={d} className="py-1">{d}</div>)}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (!d) return <div key={i} />;
          const h = hol.get(d);
          const r = ref.get(d);
          const off = weeklyOffs.includes(weekday(d));
          const lv = onLeave(d);
          const label = h?.name ?? r?.name;
          const cls = `block min-h-16 rounded-lg border p-1.5 text-left text-xs sm:min-h-20 ${d === selected ? "border-white ring-1 ring-white" : d === t ? "border-teal" : "border-white/10"} ${off ? "bg-white/[0.03] text-muted" : "bg-white/[0.06]"}`;
          const inner = (
            <>
              <span className="font-semibold">{Number(d.slice(8))}</span>
              {label && <span className={`mt-1 block truncate rounded px-1 py-0.5 text-[11px] leading-tight ${h ? kindTone[h.kind] : "border border-dashed border-white/40 text-white/80"}`}>{label}</span>}
              {lv && !label && <span className={`mt-1 block rounded px-1 py-0.5 text-[11px] leading-tight ${lv.status === "approved" ? "bg-teal/20 text-teal" : "bg-orange/20 text-orange"}`}>{lv.status === "approved" ? "On leave" : "Leave (pending)"}</span>}
            </>
          );
          const title = label ?? (lv ? `Leave (${lv.status})` : off ? "Weekly off" : undefined);
          return label && clickable ? (
            <Link key={d} href={`${basePath}?month=${month}&day=${d}#holiday-details`} scroll={false} title={`${title} — click for details`} aria-label={`${label}, ${d}. Show details`} className={`${cls} hover:border-white/60`}>{inner}</Link>
          ) : (
            <div key={d} title={title} className={cls}>{inner}</div>
          );
        })}
      </div>
      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
        <span><i className="mr-1 inline-block size-2 rounded-sm bg-red/60" />National</span>
        <span><i className="mr-1 inline-block size-2 rounded-sm bg-teal/60" />Company</span>
        <span><i className="mr-1 inline-block size-2 rounded-sm bg-orange/60" />Optional</span>
        {clickable && <span><i className="mr-1 inline-block size-2 rounded-sm border border-dashed border-white/60" />Indian gazetted holiday (not a company holiday)</span>}
      </p>
    </div>
  );
}

export const monthParam = (v: string | string[] | undefined): string => {
  const s = Array.isArray(v) ? v[0] : v;
  return s && /^\d{4}-(0[1-9]|1[0-2])$/.test(s) ? s : today().slice(0, 7);
};
