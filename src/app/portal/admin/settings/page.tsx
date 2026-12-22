import { requireAdmin } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { saveSettings } from "../../actions/admin";
import { ActionForm } from "../../components/ActionForm";
import { Card, Field, PageHeader, inputCls } from "../../components/ui";

export const metadata = { title: "Settings" };
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default async function Settings() {
  await requireAdmin();
  const s = (await getDb()).settings;
  return (
    <>
      <PageHeader title="Settings" sub="Company details printed on letters, and the leave rules employees are held to." />
      <ActionForm action={saveSettings} submit="Save settings" className="max-w-3xl space-y-6">
        <Card title="Letters & documents">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Authorised signatory name" hint="Printed under “For UUO Innovation Private Limited”."><input name="signatoryName" defaultValue={s.signatoryName} className={inputCls} /></Field>
            <Field label="Signatory title"><input name="signatoryTitle" defaultValue={s.signatoryTitle} className={inputCls} /></Field>
            <Field label="CIN (optional)"><input name="cin" defaultValue={s.cin} className={inputCls} /></Field>
            <Field label="Default notice period (days)"><input name="noticeDays" inputMode="numeric" defaultValue={s.noticeDays} className={inputCls} /></Field>
          </div>
        </Card>
        <Card title="Leave policy (per calendar year)">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Casual leave days"><input name="casual" inputMode="numeric" defaultValue={s.leaveQuota.casual} className={inputCls} /></Field>
            <Field label="Sick leave days"><input name="sick" inputMode="numeric" defaultValue={s.leaveQuota.sick} className={inputCls} /></Field>
            <Field label="Earned leave days"><input name="earned" inputMode="numeric" defaultValue={s.leaveQuota.earned} className={inputCls} /></Field>
          </div>
          <fieldset className="mt-5">
            <legend className="mb-2 text-[13px] font-medium text-muted">Weekly offs (not counted as leave)</legend>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {DAYS.map((d, i) => <label key={d} className="flex items-center gap-2 text-sm"><input type="checkbox" name="weeklyOffs" value={i} defaultChecked={s.weeklyOffs.includes(i)} className="size-4 accent-teal" />{d}</label>)}
            </div>
          </fieldset>
        </Card>
      </ActionForm>
    </>
  );
}
