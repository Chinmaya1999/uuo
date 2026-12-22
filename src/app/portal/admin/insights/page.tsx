import Link from "next/link";
import { requireAdmin } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { fmtDate } from "@/lib/portal/dates";
import { setArticleStatus } from "../../actions/insights";
import { Badge, Card, Empty, PageHeader, Table, btnGhost, btnPrimary } from "../../components/ui";

export const metadata = { title: "Insights" };

export default async function InsightsAdmin() {
  await requireAdmin();
  const db = await getDb();
  return (
    <>
      <PageHeader title="Insights" sub="News and articles published on the Insights page of the corporate website." actions={<Link href="/portal/admin/insights/new" className={btnPrimary}>Write article</Link>} />
      <Card>
        {db.articles.length === 0 ? <Empty>No articles yet. Write one and it appears on the website straight away.</Empty> : (
          <Table head={["Article", "Category", "Date", "Status", ""]}>
            {db.articles.map((a) => (
              <tr key={a.id}>
                <td className="font-medium">{a.title}<p className="text-xs text-muted">{a.author}</p></td>
                <td className="text-muted">{a.category}</td>
                <td className="whitespace-nowrap">{fmtDate(a.publishedOn)}</td>
                <td><Badge tone={a.status === "published" ? "teal" : "gray"}>{a.status}</Badge></td>
                <td className="flex gap-2">
                  <Link href={`/portal/admin/insights/${a.id}`} className={btnGhost}>Edit</Link>
                  <form action={setArticleStatus}><input type="hidden" name="id" value={a.id} /><input type="hidden" name="status" value={a.status === "published" ? "draft" : "published"} /><button className={btnGhost}>{a.status === "published" ? "Unpublish" : "Publish"}</button></form>
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </>
  );
}
