import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getUser } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { DocumentView } from "../../components/DocumentView";
import { PrintButton } from "../../components/Confirm";
import { docTitle } from "../../components/documents";
import { btnPrimary } from "../../components/ui";

export const metadata = { title: "Document" };

export default async function DocumentPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getUser();
  if (!user) redirect("/portal/login");
  if (user.mustChangePassword) redirect("/portal/change-password");
  const { id } = await params;
  const db = await getDb();
  const doc = db.docs.find((d) => d.id === id);
  // Admins can open anything; employees only their own. Anything else looks like it does not exist.
  if (!doc || (user.role !== "admin" && doc.userId !== user.id)) notFound();
  const back = user.role === "admin" ? `/portal/admin/employees/${doc.userId}` : "/portal/employee/documents";

  return (
    <div className="bg-neutral-200 px-3 py-6 print:bg-white print:p-0">
      <div className="no-print mx-auto mb-4 flex max-w-[820px] flex-wrap items-center justify-between gap-3">
        <Link href={back} className="text-sm font-medium text-neutral-800 hover:underline">← Back</Link>
        <p className="text-sm text-neutral-600">{docTitle(doc)}</p>
        <PrintButton className={btnPrimary} />
      </div>
      <DocumentView doc={doc} settings={db.settings} />
    </div>
  );
}
