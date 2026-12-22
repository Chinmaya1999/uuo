import { requireAdmin } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { fmtStamp } from "@/lib/portal/dates";
import { Card, Empty, PageHeader, Table } from "../../components/ui";

export const metadata = { title: "Activity log" };

export default async function Activity() {
  await requireAdmin();
  const log = (await getDb()).audit;
  return (
    <>
      <PageHeader title="Activity log" sub="Who changed what. The latest 500 actions are kept." />
      <Card>
        {log.length === 0 ? <Empty>No activity yet.</Empty> : (
          <Table head={["When (IST)", "Who", "Action"]}>
            {log.map((a) => <tr key={a.id}><td className="whitespace-nowrap text-muted">{fmtStamp(a.at)}</td><td className="whitespace-nowrap">{a.actor}</td><td>{a.action}</td></tr>)}
          </Table>
        )}
      </Card>
    </>
  );
}
