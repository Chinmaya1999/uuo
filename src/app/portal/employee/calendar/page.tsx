import { requireEmployee } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { fmtDate, today } from "@/lib/portal/dates";
import { MonthCalendar, monthParam } from "../../components/MonthCalendar";
import { Badge, Card, Empty, PageHeader } from "../../components/ui";

export const metadata = { title: "Holiday calendar" };

export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const me = await requireEmployee();
  const db = await getDb();
  const month = monthParam((await searchParams).month);
  const year = month.slice(0, 4);
  const yearHolidays = db.holidays.filter((h) => h.date.startsWith(year)).sort((a, b) => a.date.localeCompare(b.date));
  const t = today();

  return (
    <>
      <PageHeader title="Holiday calendar" sub="Company holidays, weekly offs and your own leave in one place." />
      <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
        <Card>
          <MonthCalendar month={month} basePath="/portal/employee/calendar" holidays={db.holidays} weeklyOffs={db.settings.weeklyOffs} leaves={db.leaves.filter((l) => l.userId === me.id)} />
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
    </>
  );
}
