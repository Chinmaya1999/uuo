import { indiaHolidays } from "@/lib/portal/india-holidays";
import { requireAdmin } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { fmtDate, isISODate, today } from "@/lib/portal/dates";
import { addHoliday, addNationalHolidays, deleteHoliday } from "../../actions/admin";
import { ActionForm } from "../../components/ActionForm";
import { ConfirmButton } from "../../components/Confirm";
import { HolidayDetails } from "../../components/HolidayDetails";
import { MonthCalendar, monthParam } from "../../components/MonthCalendar";
import { Badge, Card, Empty, Field, PageHeader, btnGhost, inputCls } from "../../components/ui";

export const metadata = { title: "Holiday calendar" };

export default async function AdminHolidays({ searchParams }: { searchParams: Promise<{ month?: string; day?: string }> }) {
  await requireAdmin();
  const db = await getDb();
  const sp = await searchParams;
  const month = monthParam(sp.month);
  const year = month.slice(0, 4);
  const picked = sp.day && isISODate(sp.day) && sp.day.startsWith(month) ? sp.day : "";
  const list = db.holidays.filter((h) => h.date.startsWith(year)).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <>
      <PageHeader title="Holiday calendar" sub="Holidays you add here appear on every employee’s calendar and are skipped when counting leave days." />
      <div className="grid gap-6 xl:grid-cols-[1fr_24rem]">
        <div><Card><MonthCalendar month={month} basePath="/portal/admin/holidays" holidays={db.holidays} weeklyOffs={db.settings.weeklyOffs} reference={indiaHolidays(year).list} selected={picked} /></Card><HolidayDetails picked={picked} holidays={db.holidays} weeklyOffs={db.settings.weeklyOffs} /></div>
        <div className="space-y-6">
          <Card title="Add a holiday">
            <ActionForm action={addHoliday} submit="Add holiday" resetOnSuccess className="space-y-4">
              <Field label="Date"><input name="date" type="date" required defaultValue={today()} className={inputCls} /></Field>
              <Field label="Name"><input name="name" required maxLength={80} placeholder="e.g. Diwali" className={inputCls} /></Field>
              <Field label="Type">
                <select name="kind" className={inputCls} defaultValue="company"><option value="company">Company holiday</option><option value="national">National holiday</option><option value="optional">Optional / restricted</option></select>
              </Field>
            </ActionForm>
          </Card>
          <Card title="Quick add">
            <ActionForm action={addNationalHolidays} submit="Add Indian national & gazetted holidays" submitClass={btnGhost}>
              <Field label="Year" hint="Adds the official Central Government list for that year (2027 is included in full). Employees see which ones the company observes."><input name="year" defaultValue={year} className={inputCls} /></Field>
            </ActionForm>
          </Card>
        </div>
      </div>
      <Card title={`Holidays in ${year}`} className="mt-6">
        {list.length === 0 ? <Empty>No holidays for {year} yet.</Empty> : (
          <ul className="divide-y divide-white/10">
            {list.map((h) => (
              <li key={h.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                <span>{fmtDate(h.date)} — {h.name} <Badge tone={h.kind === "national" ? "red" : h.kind === "company" ? "teal" : "amber"}>{h.kind}</Badge></span>
                <form action={deleteHoliday}><input type="hidden" name="id" value={h.id} /><ConfirmButton message={`Remove ${h.name}?`} className="text-sm text-muted hover:text-red">Remove</ConfirmButton></form>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}
