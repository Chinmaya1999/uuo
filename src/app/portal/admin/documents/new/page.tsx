import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { addDays, today } from "@/lib/portal/dates";
import { monthlyDeductions, monthlyGross } from "@/lib/portal/payroll";
import { generateExperienceLetter, generateOfferLetter, generateRelievingLetter, generateSalarySlip } from "../../../actions/admin";
import { ActionForm } from "../../../components/ActionForm";
import { MonthPicker } from "../../../components/MonthPicker";
import { DOC_LABEL } from "../../../components/documents";
import { Card, Field, PageHeader, btnGhost, inputCls } from "../../../components/ui";
import type { DocKind } from "@/lib/portal/types";

export const metadata = { title: "Generate document" };

export default async function NewDocument({ searchParams }: { searchParams: Promise<{ type?: string; employee?: string }> }) {
  await requireAdmin();
  const { type, employee } = await searchParams;
  if (!type || !(type in DOC_LABEL)) redirect("/portal/admin/documents");
  const kind = type as DocKind;
  const db = await getDb();
  const people = db.users.filter((u) => u.role === "employee").sort((a, b) => a.name.localeCompare(b.name));
  const u = people.find((p) => p.id === employee);
  const t = today();

  if (!u) {
    return (
      <>
        <PageHeader title={`Generate ${DOC_LABEL[kind].toLowerCase()}`} sub="Choose the registered employee this document is for." />
        <Card className="max-w-xl">
          {people.length === 0 ? <p className="text-sm text-muted">Register an employee first.</p> : (
            <form className="space-y-4">
              <input type="hidden" name="type" value={kind} />
              <Field label="Employee">
                <select name="employee" required className={inputCls} defaultValue="">
                  <option value="" disabled>Select…</option>
                  {people.map((p) => <option key={p.id} value={p.id}>{p.name} — {p.employeeCode}{p.status !== "active" ? ` (${p.status})` : ""}</option>)}
                </select>
              </Field>
              <button className={btnGhost}>Continue</button>
            </form>
          )}
        </Card>
      </>
    );
  }

  const who = <input type="hidden" name="employeeId" value={u.id} />;
  return (
    <>
      <PageHeader title={`${DOC_LABEL[kind]} for ${u.name}`} sub={`${u.employeeCode} · ${u.designation}. Review the details; the document is saved and shown to the employee.`} />
      <Card className="max-w-3xl">
        {kind === "salary-slip" && (
          <ActionForm action={generateSalarySlip} submit="Generate salary slip" className="grid gap-4 sm:grid-cols-2">
            {who}
            <Field label="Salary month"><MonthPicker name="month" defaultValue={t.slice(0, 7)} /></Field>
            <Field label="Loss-of-pay days" hint="Unpaid days in the chosen month; earnings are reduced proportionally. Earlier months get none."><input name="lop" inputMode="numeric" defaultValue="0" className={inputCls} /></Field>
            <Field label="Months to generate" hint="3 = the chosen month and the 2 before it. Months already issued or before joining are skipped.">
              <select name="count" defaultValue="1" className={inputCls}><option value="1">This month only</option><option value="3">Last 3 months</option><option value="6">Last 6 months</option></select>
            </Field>
            <Field label="Remarks (optional)" className="sm:col-span-2"><input name="remarks" maxLength={200} className={inputCls} /></Field>
            <p className="text-sm text-muted sm:col-span-2">Credited to the bank each month: ₹{(monthlyGross(u.salary) - monthlyDeductions(u.salary)).toLocaleString("en-IN")} (gross ₹{monthlyGross(u.salary).toLocaleString("en-IN")} − deductions ₹{monthlyDeductions(u.salary).toLocaleString("en-IN")}). Company-paid accommodation ₹{(u.salary.accommodation ?? 0).toLocaleString("en-IN")} is not included. Change these in the employee’s profile.</p>
          </ActionForm>
        )}
        {kind === "offer-letter" && (
          <ActionForm action={generateOfferLetter} submit="Generate offer letter" className="grid gap-4 sm:grid-cols-2">
            {who}
            <Field label="Designation"><input name="designation" required defaultValue={u.designation} className={inputCls} /></Field>
            <Field label="Work location"><input name="location" defaultValue={u.location} className={inputCls} /></Field>
            <Field label="Annual CTC (₹)" hint="Prefilled as 12 × monthly gross; edit if CTC includes other components."><input name="ctcAnnual" inputMode="numeric" required defaultValue={monthlyGross(u.salary) * 12 || ""} className={inputCls} /></Field>
            <Field label="Date of joining"><input type="date" name="joiningOn" required defaultValue={u.joinedOn} className={inputCls} /></Field>
            <Field label="Probation (months)"><input name="probationMonths" inputMode="numeric" defaultValue="3" className={inputCls} /></Field>
            <Field label="Notice period (days)"><input name="noticeDays" inputMode="numeric" defaultValue={db.settings.noticeDays} className={inputCls} /></Field>
            <Field label="Reporting to"><input name="reportingTo" defaultValue={u.manager} className={inputCls} /></Field>
            <Field label="Offer valid till"><input type="date" name="validTill" required defaultValue={addDays(t, 7)} className={inputCls} /></Field>
          </ActionForm>
        )}
        {kind === "experience-letter" && (
          <ActionForm action={generateExperienceLetter} submit="Generate experience letter" className="grid gap-4 sm:grid-cols-2">
            {who}
            <Field label="Designation held"><input name="designation" required defaultValue={u.designation} className={inputCls} /></Field>
            <div />
            <Field label="From"><input type="date" name="from" required defaultValue={u.joinedOn} className={inputCls} /></Field>
            <Field label="To"><input type="date" name="to" required defaultValue={u.exitedOn || t} className={inputCls} /></Field>
            <Field label="Additional remark (optional)" hint="e.g. a line about conduct or performance. Left blank, none is added." className="sm:col-span-2"><textarea name="remarks" rows={3} maxLength={300} className={inputCls} /></Field>
          </ActionForm>
        )}
        {kind === "relieving-letter" && (
          <ActionForm action={generateRelievingLetter} submit="Generate relieving letter" className="grid gap-4 sm:grid-cols-2">
            {who}
            <Field label="Resignation date"><input type="date" name="resignedOn" required className={inputCls} /></Field>
            <Field label="Last working day"><input type="date" name="lastDay" required defaultValue={u.exitedOn} className={inputCls} /></Field>
            <label className="flex items-start gap-2 text-sm sm:col-span-2">
              <input type="checkbox" name="markExited" defaultChecked className="mt-1 size-4 accent-teal" />
              <span>Mark this employee as exited. They keep access to their own documents but can no longer use leave or the calendar.</span>
            </label>
          </ActionForm>
        )}
      </Card>
    </>
  );
}
