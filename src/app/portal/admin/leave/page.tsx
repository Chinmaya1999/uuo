import { requireAdmin } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { fmtDate, fmtStamp } from "@/lib/portal/dates";
import { balances, leaveLabel, statusTone } from "@/lib/portal/leave";
import { decideLeave } from "../../actions/admin";
import { Badge, Card, Empty, PageHeader, Table, btnGhost, btnPrimary, inputCls } from "../../components/ui";

export const metadata = { title: "Leave requests" };

export default async function AdminLeave() {
  await requireAdmin();
  const db = await getDb();
  const who = (id: string) => db.users.find((u) => u.id === id);
  const pending = db.leaves.filter((l) => l.status === "pending").sort((a, b) => a.from.localeCompare(b.from));
  const history = db.leaves.filter((l) => l.status !== "pending").sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 30);

  return (
    <>
      <PageHeader title="Leave requests" sub="Approve or reject employee leave. Approved leave shows on the employee’s calendar and is deducted from their balance." />
      <Card title={`Awaiting decision (${pending.length})`}>
        {pending.length === 0 ? <Empty>No pending requests.</Empty> : (
          <ul className="space-y-4">
            {pending.map((l) => {
              const u = who(l.userId);
              const b = balances(db, l.userId, l.from.slice(0, 4)).find((x) => x.type === l.type);
              const clash = db.leaves.filter((o) => o.id !== l.id && o.status === "approved" && o.from <= l.to && o.to >= l.from && who(o.userId)?.department === u?.department && o.userId !== l.userId).length;
              return (
                <li key={l.id} className="rounded-xl border border-white/15 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold">{u?.name ?? "—"} <span className="font-normal text-muted">· {u?.department}</span></p>
                      <p className="text-sm">{leaveLabel(l.type)} · {fmtDate(l.from)}{l.to !== l.from && ` – ${fmtDate(l.to)}`} · <b>{l.days} day{l.days === 1 ? "" : "s"}</b></p>
                      <p className="mt-1 text-sm text-muted">“{l.reason}”</p>
                      <p className="mt-1 text-xs text-muted">Requested {fmtStamp(l.createdAt)}{b && ` · ${b.left + l.days} ${b.label.toLowerCase()} available before this request`}{clash > 0 && ` · ${clash} teammate(s) in the same department also off`}</p>
                    </div>
                  </div>
                  <form action={decideLeave} className="mt-3 flex flex-wrap items-center gap-2">
                    <input type="hidden" name="id" value={l.id} />
                    <input name="note" maxLength={300} placeholder="Note to employee (optional)" className={`${inputCls} max-w-xs`} aria-label="Note" />
                    <button name="decision" value="approved" className={btnPrimary}>Approve</button>
                    <button name="decision" value="rejected" className={btnGhost}>Reject</button>
                  </form>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
      <Card title="Recent decisions" className="mt-6">
        {history.length === 0 ? <Empty>Nothing decided yet.</Empty> : (
          <Table head={["Employee", "Leave", "Dates", "Status", "Decided by"]}>
            {history.map((l) => (
              <tr key={l.id}>
                <td>{who(l.userId)?.name ?? "—"}</td><td>{leaveLabel(l.type)} ({l.days}d)</td>
                <td className="whitespace-nowrap">{fmtDate(l.from)}{l.to !== l.from && ` – ${fmtDate(l.to)}`}</td>
                <td><Badge tone={statusTone[l.status]}>{l.status}</Badge></td><td className="text-muted">{l.decidedBy || "—"}</td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </>
  );
}
