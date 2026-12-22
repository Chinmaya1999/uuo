import { requireEmployee } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { indiaHolidays } from "@/lib/portal/india-holidays";
import { fmtDate, isISODate, today, weekday } from "@/lib/portal/dates";
import { HolidayDetails } from "../../components/HolidayDetails";
import { MonthCalendar, monthParam } from "../../components/MonthCalendar";
import { Badge, Card, Empty, PageHeader } from "../../components/ui";

export const metadata = { title: "Holiday calendar" };

export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ month?: string; day?: string }> }) {
  const me = await requireEmployee();
  const db = await getDb();
  const sp = await searchParams;
  const month = monthParam(sp.month);
  const year = month.slice(0, 4);
  const yearHolidays = db.holidays.filter((h) => h.date.startsWith(year)).sort((a, b) => a.date.localeCompare(b.date));
  const t = today();
  const india = indiaHolidays(year);
  const observed = new Set(db.holidays.map((h) => h.date));
  const DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const picked = sp.day && isISODate(sp.day) && sp.day.startsWith(month) ? sp.day : "";

  return (
    <>
      <PageHeader title="Holiday calendar" sub="Company holidays, weekly offs and your own leave in one place." />
      <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
        <Card>
          <MonthCalendar month={month} basePath="/portal/employee/calendar" holidays={db.holidays} weeklyOffs={db.settings.weeklyOffs} leaves={db.leaves.filter((l) => l.userId === me.id)} reference={india.list} selected={picked} />
        </Card>
        <Card title={`Holidays in ${year}`}>
          {yearHolidays.length === 0 ? <Empty>No holidays added for {year} yet.</Empty> : (
            <ul className="divide-y divide-white/10">
              {yearHolidays.map((h) => (
                <li key={h.id} className={`flex items-center justify-between gap-3 py-2.5 text-sm ${h.date < t ? "opacity-50" : ""}`}>
                  <span>{h.name} <Badge tone={h.kind === "national" ? "red" : h.kind === "company" ? "teal" : "amber"}>{h.kind}</Badge></span>
                  <span className="shrink-0 text-muted">{fmtDate(h.date)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <HolidayDetails picked={picked} holidays={db.holidays} weeklyOffs={db.settings.weeklyOffs} leaves={db.leaves.filter((l) => l.userId === me.id)} />

      <Card title={`Indian national & gazetted holidays ${year}`} className="mt-6">
        <ul className="divide-y divide-white/10">
          {india.list.map((h) => (
            <li key={h.date} className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5 text-sm ${h.date < t ? "opacity-50" : ""}`}>
              <span>{h.name} {h.national && <Badge tone="red">national</Badge>}</span>
              <span className="flex items-center gap-3 text-muted">
                {fmtDate(h.date)} · {DAY[weekday(h.date)]}
                {observed.has(h.date) ? <Badge tone="teal">UUO holiday</Badge> : <Badge tone="gray">not a company holiday</Badge>}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-muted">
          {india.complete
            ? "From the Central Government gazetted list (DoPT order of 16 July 2026). Moon-based festival dates can shift by a day; the company decides which of these it observes. Only holidays marked “UUO holiday” are skipped when counting leave."
            : `Only the fixed-date holidays are shown for ${year}: the full festival list has not been published here yet. Company holidays above are always up to date.`}
        </p>
      </Card>
    </>
  );
}
