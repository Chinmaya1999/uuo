import { requireEmployee } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { indiaHolidays } from "@/lib/portal/india-holidays";
import { fmtDate, fmtLongDate, isISODate, parse, today, weekday } from "@/lib/portal/dates";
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
  const FULL_DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const picked = sp.day && isISODate(sp.day) && sp.day.startsWith(month) ? sp.day : "";
  const company = picked ? db.holidays.find((h) => h.date === picked) : undefined;
  const national = picked ? india.list.find((h) => h.date === picked) : undefined;
  const myLeave = picked ? db.leaves.find((l) => l.userId === me.id && (l.status === "approved" || l.status === "pending") && l.from <= picked && l.to >= picked) : undefined;
  const away = picked ? Math.round((parse(picked).getTime() - parse(t).getTime()) / 86_400_000) : 0;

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

      {(company || national) && (
        <Card title="Holiday details" className="mt-6 scroll-mt-6 border-teal/40">
          <div id="holiday-details" className="scroll-mt-24">
            <h3 className="font-heading text-xl font-bold">{company?.name ?? national?.name}</h3>
            <p className="mt-1 text-muted">{FULL_DAY[weekday(picked)]}, {fmtLongDate(picked)} · {away === 0 ? "today" : away > 0 ? `in ${away} day${away === 1 ? "" : "s"}` : `${-away} day${away === -1 ? "" : "s"} ago`}</p>
            <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
              <div><dt className="text-xs uppercase tracking-wide text-muted">Type</dt><dd className="mt-0.5 font-medium">{national?.national ? "National holiday" : national ? "Gazetted holiday (Central Government list)" : company?.kind === "optional" ? "Optional / restricted holiday" : company?.kind === "national" ? "National holiday" : "Company holiday"}</dd></div>
              <div><dt className="text-xs uppercase tracking-wide text-muted">At UUO</dt><dd className="mt-0.5 font-medium">{company ? "Company holiday — office closed" : "Not a company holiday — normal working day unless HR says otherwise"}</dd></div>
              <div><dt className="text-xs uppercase tracking-wide text-muted">Leave</dt><dd className="mt-0.5 font-medium">{company ? "Not counted as a leave day" : "Counted as a normal working day if you take leave"}</dd></div>
              {db.settings.weeklyOffs.includes(weekday(picked)) && <div><dt className="text-xs uppercase tracking-wide text-muted">Note</dt><dd className="mt-0.5 font-medium">Falls on a weekly off ({FULL_DAY[weekday(picked)]}); no extra day off is given.</dd></div>}
              {myLeave && <div><dt className="text-xs uppercase tracking-wide text-muted">Your leave</dt><dd className="mt-0.5 font-medium">You have {myLeave.status} leave covering this date.</dd></div>}
            </dl>
          </div>
        </Card>
      )}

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
