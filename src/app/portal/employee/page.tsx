import Link from "next/link";
import { FestiveBanner } from "../components/FestiveBanner";
import { requireEmployee } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { balances, leaveLabel, statusTone } from "@/lib/portal/leave";
import { fmtDate, fmtStamp, today } from "@/lib/portal/dates";
import { Badge, Card, Empty, PageHeader, Stat, btnPrimary } from "../components/ui";

export const metadata = { title: "My dashboard" };

export default async function EmployeeDashboard() {
  const me = await requireEmployee();
  const db = await getDb();
  const t = today();
  const bal = balances(db, me.id, t.slice(0, 4));
  const mine = db.leaves.filter((l) => l.userId === me.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const upcoming = db.holidays.filter((h) => h.date >= t).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
  const docs = db.docs.filter((d) => d.userId === me.id).length;
  const pending = mine.filter((l) => l.status === "pending").length;

  return (
    <>
      <PageHeader title={`Welcome, ${me.name.split(" ")[0]}`} sub={`${me.designation} · ${me.department} · ${me.employeeCode}`} actions={<Link href="/portal/employee/leave" className={btnPrimary}>Apply for leave</Link>} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {bal.map((b) => <Stat key={b.type} label={`${b.label} left`} value={b.left} hint={`${b.used} used${b.pending ? ` · ${b.pending} pending` : ""} of ${b.quota}`} />)}
        <Stat label="Documents issued" value={docs} hint="Letters & salary slips" tone="orange" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Upcoming holidays" action={<Link href="/portal/employee/calendar" className="text-sm text-teal hover:underline">Full calendar</Link>}>
          {upcoming.length === 0 ? <Empty>No upcoming holidays in the calendar yet.</Empty> : (
            <ul className="divide-y divide-white/10">
              {upcoming.map((h) => (
                <li key={h.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                  <span>{h.name}</span><span className="text-muted">{fmtDate(h.date)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Recent leave requests" action={pending ? <Badge tone="amber">{pending} pending</Badge> : undefined}>
          {mine.length === 0 ? <Empty>You have not applied for any leave.</Empty> : (
            <ul className="divide-y divide-white/10">
              {mine.slice(0, 5).map((l) => (
                <li key={l.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                  <span>{leaveLabel(l.type)} · {fmtDate(l.from)}{l.to !== l.from && ` – ${fmtDate(l.to)}`} <span className="text-muted">({l.days}d)</span></span>
                  <Badge tone={statusTone[l.status]}>{l.status}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Card title="Company announcements" className="mt-6">
        {db.announcements.length === 0 ? <Empty>No announcements right now.</Empty> : (
          <ul className="space-y-4">
            {db.announcements.slice(0, 4).map((a) => (
              <li key={a.id}>
                {a.theme ? <FestiveBanner theme={a.theme} title={a.title} meta={`${a.by} · ${fmtStamp(a.createdAt)}`}>{a.body}</FestiveBanner> : (
                  <>
                    <p className="font-semibold">{a.title}</p>
                    <p className="whitespace-pre-line text-sm text-muted">{a.body}</p>
                    <p className="mt-1 text-xs text-white/40">{a.by} · {fmtStamp(a.createdAt)}</p>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}
