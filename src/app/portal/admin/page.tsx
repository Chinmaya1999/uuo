import Link from "next/link";
import { requireAdmin } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { fmtDate, fmtStamp, today } from "@/lib/portal/dates";
import { leaveLabel } from "@/lib/portal/leave";
import { monthlyGross } from "@/lib/portal/payroll";
import { inr } from "@/lib/portal/money";
import { Card, Empty, PageHeader, Stat, btnGhost, btnPrimary } from "../components/ui";

export const metadata = { title: "Admin overview" };

export default async function AdminOverview() {
  await requireAdmin();
  const db = await getDb();
  const t = today();
  const staff = db.users.filter((u) => u.role === "employee");
  const active = staff.filter((u) => u.status === "active");
  const pending = db.leaves.filter((l) => l.status === "pending");
  const away = db.leaves.filter((l) => l.status === "approved" && l.from <= t && l.to >= t);
  const name = (id: string) => db.users.find((u) => u.id === id)?.name ?? "—";
  const month = t.slice(0, 7);
  const slips = db.docs.filter((d) => d.kind === "salary-slip" && d.data.month === month).length;
  const payroll = active.reduce((s, u) => s + monthlyGross(u.salary), 0);
  const upcoming = db.holidays.filter((h) => h.date >= t).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 4);
  const depts = [...active.reduce((m, u) => m.set(u.department, (m.get(u.department) ?? 0) + 1), new Map<string, number>())].sort((a, b) => b[1] - a[1]);
  const openRoles = db.jobs.filter((j) => j.status === "open").length;
  const newApps = db.applications.filter((a) => a.status === "new").length;
  const newJoiners = active.filter((u) => u.joinedOn && u.joinedOn >= t.slice(0, 8) + "01").length;
  const missingSalary = active.filter((u) => monthlyGross(u.salary) <= 0).length;

  return (
    <>
      <PageHeader title="Admin overview" sub="Everything happening with your people, at a glance." actions={<><Link href="/portal/admin/employees/new" className={btnPrimary}>Register employee</Link><Link href="/portal/admin/documents" className={btnGhost}>Payroll & letters</Link></>} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Active employees" value={active.length} hint={`${newJoiners} joined this month · ${staff.length - active.length} inactive`} />
        <Stat label="Leave awaiting approval" value={pending.length} tone={pending.length ? "orange" : "teal"} hint={pending.length ? "Needs your decision" : "All caught up"} />
        <Stat label="On leave today" value={away.length} tone="red" hint={away.length ? away.map((l) => name(l.userId)).join(", ") : "Everyone is in"} />
        <Stat label="Monthly gross payroll" value={inr(payroll)} hint={`${slips}/${active.length} salary slips issued for ${month}`} tone="orange" />
      </div>

      {(missingSalary > 0 || !db.settings.signatoryName) && (
        <Card className="mt-6 border-orange/40" title="Setup to finish">
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted">
            {missingSalary > 0 && <li>{missingSalary} active employee(s) have no salary structure yet — salary slips can’t be issued for them. <Link href="/portal/admin/employees" className="text-teal hover:underline">Open employees</Link></li>}
            {!db.settings.signatoryName && <li>Add the authorised signatory’s name so letters show who signed them. <Link href="/portal/admin/settings" className="text-teal hover:underline">Open settings</Link></li>}
          </ul>
        </Card>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Pending leave requests" action={<Link href="/portal/admin/leave" className="text-sm text-teal hover:underline">Review all</Link>}>
          {pending.length === 0 ? <Empty>No requests waiting.</Empty> : (
            <ul className="divide-y divide-white/10">
              {pending.slice(0, 5).map((l) => (
                <li key={l.id} className="py-2.5 text-sm">
                  <span className="font-medium">{name(l.userId)}</span> · {leaveLabel(l.type)} · {l.days}d
                  <p className="text-xs text-muted">{fmtDate(l.from)}{l.to !== l.from && ` – ${fmtDate(l.to)}`}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card title="Headcount by department">
          {depts.length === 0 ? <Empty>Register your first employee to see this.</Empty> : (
            <ul className="space-y-3">
              {depts.map(([d, n]) => (
                <li key={d} className="text-sm">
                  <div className="mb-1 flex justify-between"><span>{d}</span><span className="text-muted">{n}</span></div>
                  <div className="h-2 rounded-full bg-white/10"><div className="h-2 rounded-full bg-teal" style={{ width: `${(n / active.length) * 100}%` }} /></div>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card title="Careers" action={<Link href="/portal/admin/careers" className="text-sm text-teal hover:underline">Manage</Link>}>
          <p className="text-sm text-muted"><b className="text-white">{openRoles}</b> open role{openRoles === 1 ? "" : "s"} on the website · <b className={newApps ? "text-orange" : "text-white"}>{newApps}</b> new application{newApps === 1 ? "" : "s"}</p>
          <p className="mt-3 text-xs text-muted">Create openings and review applicants from Careers.</p>
        </Card>
        <Card title="Insights" action={<Link href="/portal/admin/insights" className="text-sm text-teal hover:underline">Manage</Link>}>
          <p className="text-sm text-muted"><b className="text-white">{db.articles.filter((a) => a.status === "published").length}</b> published article{db.articles.filter((a) => a.status === "published").length === 1 ? "" : "s"} on the website</p>
          <p className="mt-3 text-xs text-muted">Post company news, product updates and articles from Insights.</p>
        </Card>
        <Card title="Upcoming holidays" action={<Link href="/portal/admin/holidays" className="text-sm text-teal hover:underline">Manage</Link>}>
          {upcoming.length === 0 ? <Empty>No upcoming holidays. Add them so employees can plan.</Empty> : (
            <ul className="divide-y divide-white/10">{upcoming.map((h) => <li key={h.id} className="flex justify-between py-2.5 text-sm"><span>{h.name}</span><span className="text-muted">{fmtDate(h.date)}</span></li>)}</ul>
          )}
        </Card>
        <Card title="Recent activity" action={<Link href="/portal/admin/activity" className="text-sm text-teal hover:underline">View log</Link>}>
          {db.audit.length === 0 ? <Empty>Nothing yet.</Empty> : (
            <ul className="divide-y divide-white/10">{db.audit.slice(0, 5).map((a) => <li key={a.id} className="py-2.5 text-sm">{a.action}<p className="text-xs text-muted">{a.actor} · {fmtStamp(a.at)}</p></li>)}</ul>
          )}
        </Card>
      </div>
    </>
  );
}
