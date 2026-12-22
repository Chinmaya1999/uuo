"use client";

import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { inputCls } from "./ui";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Month + year picker that works in every browser (Safari has no native <input type="month">). Submits `name` as YYYY-MM. */
export function MonthPicker({ name, defaultValue }: { name: string; defaultValue: string }) {
  const [y0, m0] = defaultValue.split("-").map(Number);
  const [year, setYear] = useState(y0);
  const [month, setMonth] = useState(m0);
  const years = Array.from({ length: 8 }, (_, i) => y0 - 5 + i);
  return (
    <div className="relative flex gap-2">
      <input type="hidden" name={name} value={`${year}-${String(month).padStart(2, "0")}`} />
      <CalendarDays size={18} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-teal" />
      <select aria-label="Month" value={month} onChange={(e) => setMonth(Number(e.target.value))} className={`${inputCls} pl-10`}>
        {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
      </select>
      <select aria-label="Year" value={year} onChange={(e) => setYear(Number(e.target.value))} className={`${inputCls} max-w-28`}>
        {years.map((y) => <option key={y} value={y}>{y}</option>)}
      </select>
    </div>
  );
}
