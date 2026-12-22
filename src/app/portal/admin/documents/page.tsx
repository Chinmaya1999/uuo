import Link from "next/link";
import { requireAdmin } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { fmtDate } from "@/lib/portal/dates";
import { deleteDocument } from "../../actions/admin";
import { ConfirmButton } from "../../components/Confirm";
import { DOC_LABEL, docTitle } from "../../components/documents";
import { Card, Empty, PageHeader, Table, btnDanger, btnGhost } from "../../components/ui";

export const metadata = { title: "Payroll & letters" };

const kinds = [
  { type: "salary-slip", desc: "Monthly payslip calculated from the employee’s salary structure, with loss-of-pay days." },
  { type: "offer-letter", desc: "Offer of employment with CTC, joining date, probation and a salary annexure." },
  { type: "experience-letter", desc: "Experience certificate with designation and period of service." },
  { type: "relieving-letter", desc: "Relieving letter confirming the last working day. Can mark the employee as exited." },
] as const;

export default async function Documents() {
  await requireAdmin();
  const db = await getDb();
  const name = (id: string) => db.users.find((u) => u.id === id)?.name ?? "—";
  const docs = [...db.docs].sort((a, b) => b.issuedOn.localeCompare(a.issuedOn) || b.number.localeCompare(a.number)).slice(0, 60);

  return (
    <>
      <PageHeader title="Payroll & letters" sub="Generate a document for a registered employee. It is saved and appears instantly in that employee’s own portal." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kinds.map((k) => (
          <Card key={k.type} title={DOC_LABEL[k.type]}>
            <p className="mb-4 min-h-16 text-sm text-muted">{k.desc}</p>
            <Link href={`/portal/admin/documents/new?type=${k.type}`} className={btnGhost}>Generate</Link>
          </Card>
        ))}
      </div>

      <Card title="Issued documents" className="mt-6">
        {docs.length === 0 ? <Empty>Nothing issued yet.</Empty> : (
          <Table head={["Employee", "Document", "Reference", "Issued", ""]}>
            {docs.map((d) => (
              <tr key={d.id}>
                <td className="font-medium">{name(d.userId)}</td><td>{docTitle(d)}</td>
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
