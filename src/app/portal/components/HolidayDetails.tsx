import { indiaHolidays } from "@/lib/portal/india-holidays";
import { fmtLongDate, parse, today, weekday } from "@/lib/portal/dates";
import type { Holiday, Leave } from "@/lib/portal/types";
import { Card } from "./ui";

const FULL_DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Details for the holiday date picked on the calendar (?day=YYYY-MM-DD). Renders nothing if that date is not a holiday. */
export function HolidayDetails({ picked, holidays, weeklyOffs, leaves = [] }: { picked: string; holidays: Holiday[]; weeklyOffs: number[]; leaves?: Leave[] }) {
  if (!picked) return null;
  const company = holidays.find((h) => h.date === picked);
  const national = indiaHolidays(picked.slice(0, 4)).list.find((h) => h.date === picked);
  if (!company && !national) return null;
  const myLeave = leaves.find((l) => (l.status === "approved" || l.status === "pending") && l.from <= picked && l.to >= picked);
  const away = Math.round((parse(picked).getTime() - parse(today()).getTime()) / 86_400_000);
  return (
    <Card title="Holiday details" className="mt-6 scroll-mt-6 border-teal/40">
      <div id="holiday-details" className="scroll-mt-24">
        <h3 className="font-heading text-xl font-bold">{company?.name ?? national?.name}</h3>
        <p className="mt-1 text-muted">{FULL_DAY[weekday(picked)]}, {fmtLongDate(picked)} · {away === 0 ? "today" : away > 0 ? `in ${away} day${away === 1 ? "" : "s"}` : `${-away} day${away === -1 ? "" : "s"} ago`}</p>
        <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
          <div><dt className="text-xs uppercase tracking-wide text-muted">Type</dt><dd className="mt-0.5 font-medium">{national?.national ? "National holiday" : national ? "Gazetted holiday (Central Government list)" : company?.kind === "optional" ? "Optional / restricted holiday" : company?.kind === "national" ? "National holiday" : "Company holiday"}</dd></div>
          <div><dt className="text-xs uppercase tracking-wide text-muted">At UUO</dt><dd className="mt-0.5 font-medium">{company ? "Company holiday — office closed" : "Not a company holiday — normal working day unless HR says otherwise"}</dd></div>
          <div><dt className="text-xs uppercase tracking-wide text-muted">Leave</dt><dd className="mt-0.5 font-medium">{company ? "Not counted as a leave day" : "Counted as a normal working day if you take leave"}</dd></div>
          {weeklyOffs.includes(weekday(picked)) && <div><dt className="text-xs uppercase tracking-wide text-muted">Note</dt><dd className="mt-0.5 font-medium">Falls on a weekly off ({FULL_DAY[weekday(picked)]}); no extra day off is given.</dd></div>}
          {myLeave && <div><dt className="text-xs uppercase tracking-wide text-muted">Your leave</dt><dd className="mt-0.5 font-medium">You have {myLeave.status} leave covering this date.</dd></div>}
        </dl>
      </div>
    </Card>
  );
}
