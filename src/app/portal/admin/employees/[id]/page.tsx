import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { fmtDate } from "@/lib/portal/dates";
import { leaveLabel, statusTone } from "@/lib/portal/leave";
import { resetPassword, setUserStatus, updateEmployee, deleteDocument, deleteEmployee } from "../../../actions/admin";
import { ActionForm } from "../../../components/ActionForm";
import { ConfirmButton } from "../../../components/Confirm";
import { DOC_LABEL, docTitle } from "../../../components/documents";
import { EmployeeForm } from "../../../components/EmployeeForm";
import { Badge, Card, Empty, PageHeader, Table, btnDanger, btnGhost } from "../../../components/ui";

export const metadata = { title: "Employee profile" };

export default async function EmployeeProfile({ params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  const { id } = await params;
  const db = await getDb();
  const u = db.users.find((x) => x.id === id);
  if (!u) notFound();
  const docs = db.docs.filter((d) => d.userId === u.id).sort((a, b) => b.issuedOn.localeCompare(a.issuedOn));
  const leaves = db.leaves.filter((l) => l.userId === u.id).sort((a, b) => b.from.localeCompare(a.from)).slice(0, 8);
  const self = u.id === admin.id;
  const gen = (type: string) => `/portal/admin/documents/new?type=${type}&employee=${u.id}`;

  return (
    <>
      <PageHeader
        title={u.name}
        sub={`${u.employeeCode} · ${u.designation}, ${u.department}${u.status !== "active" ? ` · ${u.status}${u.exitedOn ? ` on ${fmtDate(u.exitedOn)}` : ""}` : ""}`}
        actions={u.role === "employee" && <>
          <Link href={gen("salary-slip")} className={btnGhost}>Salary slip</Link>
          <Link href={gen("offer-letter")} className={btnGhost}>Offer letter</Link>
          <Link href={gen("experience-letter")} className={btnGhost}>Experience letter</Link>
          <Link href={gen("relieving-letter")} className={btnGhost}>Relieving letter</Link>
        </>}
      />

      <EmployeeForm action={updateEmployee} user={u} submit="Save changes" />

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Account access">
          <p className="mb-4 text-sm text-muted">Status: <Badge tone={u.status === "active" ? "teal" : u.status === "disabled" ? "red" : "gray"}>{u.status}</Badge></p>
          <ActionForm action={resetPassword} submit="Reset password" submitClass={btnGhost}>
            <input type="hidden" name="id" value={u.id} />
            <p className="text-sm text-muted">Generates a new temporary password and signs them out everywhere.</p>
          </ActionForm>
          {!self && (
            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
              {u.status !== "active" && <StatusButton id={u.id} status="active" label="Reactivate" />}
              {u.status === "active" && u.role === "employee" && <StatusButton id={u.id} status="exited" label="Mark as exited" confirm="Mark as exited? They keep access to their own documents only." />}
              {u.status !== "disabled" && <StatusButton id={u.id} status="disabled" label="Disable login" confirm="Disable this account? They will be unable to sign in at all." danger />}
            </div>
          )}
          {!self && (
            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="mb-3 text-sm text-muted">Delete removes {u.name.split(" ")[0]} for good: they can no longer sign in, and their profile, leave history and all issued documents are erased. This cannot be undone. To keep records, use “Mark as exited” or “Disable login” instead.</p>
              <form action={deleteEmployee}>
                <input type="hidden" name="id" value={u.id} />
                <ConfirmButton message={`Permanently delete ${u.name} and all their records? This cannot be undone.`} className={btnDanger}>Delete employee</ConfirmButton>
              </form>
            </div>
          )}
        </Card>

        <Card title="Recent leave">
          {leaves.length === 0 ? <Empty>No leave requests.</Empty> : (
            <ul className="divide-y divide-white/10">
              {leaves.map((l) => <li key={l.id} className="flex items-center justify-between gap-3 py-2.5 text-sm"><span>{leaveLabel(l.type)} · {fmtDate(l.from)} ({l.days}d)</span><Badge tone={statusTone[l.status]}>{l.status}</Badge></li>)}
            </ul>
          )}
        </Card>
      </div>

      <Card title="Issued documents" className="mt-6">
        {docs.length === 0 ? <Empty>No documents issued to this person yet.</Empty> : (
          <Table head={["Document", "Type", "Reference", "Issued", ""]}>
            {docs.map((d) => (
              <tr key={d.id}>
                <td className="font-medium">{docTitle(d)}</td><td className="text-muted">{DOC_LABEL[d.kind]}</td>
                <td className="whitespace-nowrap text-muted">{d.number}</td><td className="whitespace-nowrap">{fmtDate(d.issuedOn)}</td>
                <td className="flex gap-2">
                  <Link href={`/portal/document/${d.id}`} className={btnGhost}>View</Link>
                  <form action={deleteDocument}><input type="hidden" name="id" value={d.id} /><ConfirmButton message="Delete this document? The employee will no longer see it." className={btnDanger}>Delete</ConfirmButton></form>
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </>
  );
}

function StatusButton({ id, status, label, confirm, danger }: { id: string; status: string; label: string; confirm?: string; danger?: boolean }) {
  return (
    <form action={setUserStatus}>
      <input type="hidden" name="id" value={id} /><input type="hidden" name="status" value={status} />
      {confirm ? <ConfirmButton message={confirm} className={danger ? btnDanger : btnGhost}>{label}</ConfirmButton> : <button className={btnGhost}>{label}</button>}
    </form>
  );
}
