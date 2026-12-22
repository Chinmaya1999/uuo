import Link from "next/link";
import { requireEmployee } from "@/lib/portal/auth";
import { fmtDate } from "@/lib/portal/dates";
import { Card, PageHeader, btnGhost } from "../../components/ui";

export const metadata = { title: "My profile" };

export default async function ProfilePage() {
  const me = await requireEmployee({ allowExited: true });
  const rows: [string, string][] = [
    ["Employee ID", me.employeeCode], ["Name", me.name], ["Work email", me.email], ["Phone", me.phone || "—"],
    ["Designation", me.designation], ["Department", me.department], ["Location", me.location || "—"], ["Employment type", me.employmentType],
    ["Date of joining", fmtDate(me.joinedOn)], ["Reporting manager", me.manager || "—"],
    ...(me.status === "exited" ? ([["Last working day", fmtDate(me.exitedOn)]] as [string, string][]) : []),
  ];
  return (
    <>
      <PageHeader title="My profile" sub="These details are maintained by HR. Ask them if anything needs correcting." actions={<Link href="/portal/change-password" className={btnGhost}>Change password</Link>} />
      <Card>
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {rows.map(([k, v]) => (
            <div key={k}><dt className="text-xs uppercase tracking-wide text-muted">{k}</dt><dd className="mt-0.5 font-medium">{v}</dd></div>
          ))}
        </dl>
      </Card>
    </>
  );
}
