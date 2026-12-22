import Link from "next/link";
import { requireAdmin } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { fmtDate } from "@/lib/portal/dates";
import { Badge, Card, Empty, PageHeader, Table, btnGhost, btnPrimary, inputCls } from "../../components/ui";

export const metadata = { title: "Employees" };

export default async function Employees({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  await requireAdmin();
  const q = ((await searchParams).q ?? "").trim().toLowerCase();
  const users = (await getDb()).users
    .filter((u) => !q || [u.name, u.email, u.employeeCode, u.department, u.designation].some((x) => x.toLowerCase().includes(q)))
    .sort((a, b) => a.employeeCode.localeCompare(b.employeeCode));
  const tone = { active: "teal", exited: "gray", disabled: "red" } as const;

  return (
    <>
      <PageHeader title="Employees" sub="Everyone with a portal account. Open a profile to edit details, set salary, reset a password or issue documents." actions={<Link href="/portal/admin/employees/new" className={btnPrimary}>Register employee</Link>} />
      <Card>
        <form className="mb-4 flex gap-2"><input name="q" defaultValue={q} placeholder="Search name, email, ID, department…" className={inputCls} aria-label="Search employees" /><button className={btnGhost}>Search</button></form>
        {users.length === 0 ? <Empty>{q ? "No one matches that search." : "No employees yet. Register the first one."}</Empty> : (
          <Table head={["ID", "Name", "Role / department", "Joined", "Status", ""]}>
            {users.map((u) => (
              <tr key={u.id}>
                <td className="whitespace-nowrap text-muted">{u.employeeCode}</td>
                <td><p className="font-medium">{u.name}</p><p className="text-xs text-muted">{u.email}</p></td>
                <td>{u.designation}<p className="text-xs text-muted">{u.department}{u.role === "admin" && " · Admin"}</p></td>
                <td className="whitespace-nowrap">{fmtDate(u.joinedOn)}</td>
                <td><Badge tone={tone[u.status]}>{u.status}</Badge></td>
                <td><Link href={`/portal/admin/employees/${u.id}`} className={btnGhost}>Open</Link></td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </>
  );
}
