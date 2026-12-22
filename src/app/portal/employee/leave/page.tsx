import { requireEmployee } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { LEAVE_TYPES, balances, leaveLabel, statusTone } from "@/lib/portal/leave";
import { fmtDate, today } from "@/lib/portal/dates";
import { applyLeave, cancelLeave } from "../../actions/employee";
import { ActionForm } from "../../components/ActionForm";
import { Badge, Card, Empty, Field, PageHeader, Stat, Table, btnGhost, inputCls } from "../../components/ui";

export const metadata = { title: "My leave" };

export default async function LeavePage() {
  const me = await requireEmployee();
  const db = await getDb();
  const t = today();
  const bal = balances(db, me.id, t.slice(0, 4));
  const mine = db.leaves.filter((l) => l.userId === me.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <>
      <PageHeader title="My leave" sub={`Balances are for ${t.slice(0, 4)}. Weekly offs and company holidays are not counted as leave days.`} />
      <div className="grid gap-4 sm:grid-cols-3">
        {bal.map((b) => <Stat key={b.type} label={b.label} value={`${b.left} left`} hint={`${b.used} used · ${b.pending} pending · ${b.quota} per year`} />)}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[22rem_1fr]">
        <Card title="Apply for leave">
          <ActionForm action={applyLeave} submit="Send request" resetOnSuccess className="space-y-4">
            <Field label="Leave type">
              <select name="type" required className={inputCls} defaultValue="casual">
                {LEAVE_TYPES.map((x) => <option key={x.key} value={x.key}>{x.label}</option>)}
              </select>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="From"><input type="date" name="from" required className={inputCls} /></Field>
              <Field label="To" hint="Leave empty for one day"><input type="date" name="to" className={inputCls} /></Field>
            </div>
            <Field label="Reason"><textarea name="reason" required rows={3} maxLength={500} className={inputCls} /></Field>
          </ActionForm>
        </Card>

        <Card title="My requests">
          {mine.length === 0 ? <Empty>No requests yet.</Empty> : (
            <Table head={["Type", "Dates", "Days", "Status", ""]}>
              {mine.map((l) => (
                <tr key={l.id}>
                  <td>{leaveLabel(l.type)}<p className="max-w-56 truncate text-xs text-muted" title={l.reason}>{l.reason}</p></td>
                  <td className="whitespace-nowrap">{fmtDate(l.from)}{l.to !== l.from && <><br />to {fmtDate(l.to)}</>}</td>
                  <td>{l.days}</td>
                  <td><Badge tone={statusTone[l.status]}>{l.status}</Badge>{l.note && <p className="mt-1 max-w-48 text-xs text-muted">“{l.note}” — {l.decidedBy}</p>}</td>
                  <td>{l.status === "pending" && <form action={cancelLeave}><input type="hidden" name="id" value={l.id} /><button className={btnGhost}>Cancel</button></form>}</td>
                </tr>
              ))}
            </Table>
          )}
        </Card>
      </div>
    </>
  );
}
