import Link from "next/link";
import { requireAdmin } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { fmtDate } from "@/lib/portal/dates";
import { setJobStatus } from "../../../actions/careers";
import { CareersTabs } from "../../../components/CareersTabs";
import { Badge, Card, Empty, PageHeader, Table, btnGhost, btnPrimary } from "../../../components/ui";

export const metadata = { title: "Job openings" };

export default async function Openings() {
  await requireAdmin();
  const db = await getDb();
  return (
    <>
      <PageHeader title="Careers" sub="Open roles are published on the careers page of the corporate website." actions={<Link href="/portal/admin/careers/openings/new" className={btnPrimary}>Create opening</Link>} />
      <CareersTabs active="openings" />
      <Card>
        {db.jobs.length === 0 ? <Empty>No openings yet. Create one and it appears on the website straight away.</Empty> : (
          <Table head={["Role", "Details", "Applicants", "Posted", "Status", ""]}>
            {db.jobs.map((j) => {
              const n = db.applications.filter((a) => a.jobId === j.id).length;
              return (
                <tr key={j.id}>
                  <td className="font-medium">{j.title}<p className="text-xs text-muted">{j.department}</p></td>
                  <td className="text-muted">{[j.location, j.type, j.experience].filter(Boolean).join(" · ")}</td>
                  <td>{n}</td><td className="whitespace-nowrap">{fmtDate(j.createdAt.slice(0, 10))}</td>
                  <td><Badge tone={j.status === "open" ? "teal" : "gray"}>{j.status}</Badge></td>
                  <td className="flex gap-2">
                    <Link href={`/portal/admin/careers/openings/${j.id}`} className={btnGhost}>Edit</Link>
                    <form action={setJobStatus}><input type="hidden" name="id" value={j.id} /><input type="hidden" name="status" value={j.status === "open" ? "closed" : "open"} /><button className={btnGhost}>{j.status === "open" ? "Close" : "Reopen"}</button></form>
                  </td>
                </tr>
              );
            })}
          </Table>
        )}
      </Card>
    </>
  );
}
