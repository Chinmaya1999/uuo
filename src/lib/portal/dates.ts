/** Date helpers. All dates are plain ISO strings and are handled in UTC so server timezone never shifts a day. */

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const DAY = 86_400_000;

export function isISODate(s: string): boolean {
  if (!ISO.test(s)) return false;
  const d = parse(s);
  return !Number.isNaN(d.getTime()) && toISO(d) === s;
}
export const parse = (s: string) => new Date(`${s}T00:00:00Z`);
export const toISO = (d: Date) => d.toISOString().slice(0, 10);
export const addDays = (s: string, n: number) => toISO(new Date(parse(s).getTime() + n * DAY));

/** Today's date in India (the company's timezone), regardless of server timezone. */
export function today(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

export function eachDay(from: string, to: string): string[] {
  const out: string[] = [];
  for (let d = from; d <= to && out.length < 800; d = addDays(d, 1)) out.push(d);
  return out;
}
export const weekday = (s: string) => parse(s).getUTCDay();

/** Counts days in [from, to] that are neither a weekly off nor a holiday. */
export function workingDays(from: string, to: string, weeklyOffs: number[], holidays: Set<string>): number {
  return eachDay(from, to).filter((d) => !weeklyOffs.includes(weekday(d)) && !holidays.has(d)).length;
}

export function daysInMonth(month: string): number {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}
export const isMonth = (s: string) => /^\d{4}-(0[1-9]|1[0-2])$/.test(s);

export function fmtDate(s: string): string {
  if (!s || !isISODate(s)) return "—";
  return parse(s).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
export function fmtLongDate(s: string): string {
  if (!s || !isISODate(s)) return "—";
  return parse(s).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
export function monthLabel(month: string): string {
  return new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
}
export const shiftMonth = (month: string, by: number) => {
  const [y, m] = month.split("-").map(Number);
  return toISO(new Date(Date.UTC(y, m - 1 + by, 1))).slice(0, 7);
};
export const fmtStamp = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
