import { requireAdmin } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { fmtStamp } from "@/lib/portal/dates";
import { deleteAnnouncement, postAnnouncement } from "../../actions/admin";
import { ActionForm } from "../../components/ActionForm";
import { ConfirmButton } from "../../components/Confirm";
import { Card, Empty, Field, PageHeader, inputCls } from "../../components/ui";

export const metadata = { title: "Announcements" };

export default async function Announcements() {
  await requireAdmin();
  const list = (await getDb()).announcements;
  return (
    <>
      <PageHeader title="Announcements" sub="Company notices appear on every employee’s dashboard." />
      <div className="grid gap-6 lg:grid-cols-[24rem_1fr]">
        <Card title="New announcement">
          <ActionForm action={postAnnouncement} submit="Post" resetOnSuccess className="space-y-4">
            <Field label="Title"><input name="title" required maxLength={100} className={inputCls} /></Field>
            <Field label="Message"><textarea name="body" required rows={5} maxLength={2000} className={inputCls} /></Field>
          </ActionForm>
        </Card>
        <Card title="Published">
          {list.length === 0 ? <Empty>No announcements yet.</Empty> : (
            <ul className="space-y-4">
              {list.map((a) => (
                <li key={a.id} className="flex items-start justify-between gap-3 border-b border-white/10 pb-4 last:border-0">
                  <div><p className="font-semibold">{a.title}</p><p className="whitespace-pre-line text-sm text-muted">{a.body}</p><p className="mt-1 text-xs text-white/40">{a.by} · {fmtStamp(a.createdAt)}</p></div>
                  <form action={deleteAnnouncement}><input type="hidden" name="id" value={a.id} /><ConfirmButton message="Remove this announcement?" className="text-sm text-muted hover:text-red">Remove</ConfirmButton></form>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
