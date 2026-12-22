import Link from "next/link";
import { requireEmployee } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { DOC_LABEL, docTitle } from "../../components/documents";
import { fmtDate } from "@/lib/portal/dates";
import { Card, Empty, PageHeader, Table, btnGhost } from "../../components/ui";

export const metadata = { title: "My documents" };

export default async function MyDocuments() {
  const me = await requireEmployee({ allowExited: true });
  const docs = (await getDb()).docs.filter((d) => d.userId === me.id).sort((a, b) => b.issuedOn.localeCompare(a.issuedOn));
  return (
    <>
      <PageHeader title="My documents" sub="Salary slips and letters issued to you by UUO. Open one, then use Print / Save as PDF to keep a copy." />
      <Card>
        {docs.length === 0 ? <Empty>Nothing has been issued to you yet.</Empty> : (
          <Table head={["Document", "Type", "Reference", "Issued", ""]}>
            {docs.map((d) => (
              <tr key={d.id}>
                <td className="font-medium">{docTitle(d)}</td>
                <td className="text-muted">{DOC_LABEL[d.kind]}</td>
                <td className="whitespace-nowrap text-muted">{d.number}</td>
                <td className="whitespace-nowrap">{fmtDate(d.issuedOn)}</td>
                <td><Link href={`/portal/document/${d.id}`} className={btnGhost}>View</Link></td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </>
  );
}
