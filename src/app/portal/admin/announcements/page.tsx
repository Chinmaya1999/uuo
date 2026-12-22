import { requireAdmin } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { fmtDate, fmtStamp } from "@/lib/portal/dates";
import { deleteAnnouncement, postAnnouncement } from "../../actions/admin";
import { AnnouncementForm } from "../../components/AnnouncementForm";
import { FestiveBanner } from "../../components/FestiveBanner";
import { ConfirmButton } from "../../components/Confirm";
import { Card, Empty, PageHeader } from "../../components/ui";

export const metadata = { title: "Announcements" };

export default async function Announcements() {
  await requireAdmin();
  const list = (await getDb()).announcements;
  return (
    <>
      <PageHeader title="Announcements" sub="Company notices appear on every employee’s dashboard. Add a festival animation for New Year, Christmas, Diwali, Holi, Eid and more." />
      <div className="grid gap-6 lg:grid-cols-[24rem_1fr]">
        <Card title="New announcement">
          <AnnouncementForm action={postAnnouncement} />
        </Card>
        <Card title="Published">
          {list.length === 0 ? <Empty>No announcements yet.</Empty> : (
            <ul className="space-y-4">
              {list.map((a) => (
                <li key={a.id} className="border-b border-white/10 pb-4 last:border-0">
                  {a.theme ? <FestiveBanner theme={a.theme} title={a.title} meta={`${a.by} · ${fmtStamp(a.createdAt)}${a.siteUntil ? ` · on public website until ${fmtDate(a.siteUntil)}` : ""}`}>{a.body}</FestiveBanner> : (
                    <div><p className="font-semibold">{a.title}</p><p className="whitespace-pre-line text-sm text-muted">{a.body}</p><p className="mt-1 text-xs text-white/40">{a.by} · {fmtStamp(a.createdAt)}</p></div>
                  )}
                  <form action={deleteAnnouncement} className="mt-2 text-right"><input type="hidden" name="id" value={a.id} /><ConfirmButton message="Remove this announcement?" className="text-sm text-muted hover:text-red">Remove</ConfirmButton></form>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
