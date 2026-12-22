import type { ActionState, User } from "@/lib/portal/types";
import { emptySalary } from "@/lib/portal/store";
import { monthlyDeductions, monthlyGross } from "@/lib/portal/payroll";
import { num } from "@/lib/portal/money";
import { ActionForm } from "./ActionForm";
import { Card, Field, inputCls } from "./ui";

const TYPES = ["Full-time", "Part-time", "Intern", "Contract"];

const salaryFields: [string, string][] = [
  ["basic", "Basic salary"], ["hra", "House rent allowance (paid to employee)"], ["special", "Special allowance"], ["otherAllowance", "Other allowances"],
  ["pf", "Provident fund (deduction)"], ["professionalTax", "Professional tax (deduction)"], ["tds", "Income tax / TDS (deduction)"], ["otherDeduction", "Other deductions"], ["accommodation", "Company-paid accommodation (company pays directly)"],
];

export function EmployeeForm({ action, user, submit }: { action: (fd: FormData) => Promise<ActionState>; user?: User; submit: string }) {
  const s = user?.salary ?? emptySalary();
  const v = (k: keyof User) => (user ? String(user[k] ?? "") : "");
  return (
    <ActionForm action={action} submit={submit} className="space-y-6" resetOnSuccess={!user}>
      {user && <input type="hidden" name="id" value={user.id} />}
      <Card title="Personal & job details">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name"><input name="name" required defaultValue={v("name")} className={inputCls} /></Field>
          <Field label="Work email (their login)"><input name="email" type="email" required defaultValue={v("email")} className={inputCls} /></Field>
          <Field label="Phone"><input name="phone" defaultValue={v("phone")} className={inputCls} /></Field>
          <Field label="Date of joining"><input name="joinedOn" type="date" required defaultValue={v("joinedOn")} className={inputCls} /></Field>
          <Field label="Designation"><input name="designation" required defaultValue={v("designation")} className={inputCls} /></Field>
          <Field label="Department"><input name="department" required defaultValue={v("department")} list="depts" className={inputCls} /></Field>
          <Field label="Work location"><input name="location" defaultValue={v("location")} className={inputCls} /></Field>
          <Field label="Employment type">
            <select name="employmentType" defaultValue={user?.employmentType ?? "Full-time"} className={inputCls}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
          </Field>
          <Field label="Reporting manager"><input name="manager" defaultValue={v("manager")} className={inputCls} /></Field>
          {!user && (
            <Field label="Portal access">
              <select name="role" defaultValue="employee" className={inputCls}>
                <option value="employee">Employee</option>
                <option value="admin">Administrator (full access)</option>
              </select>
            </Field>
          )}
        </div>
        <datalist id="depts">{["Management", "Operations", "Sales", "Marketing", "Design", "Engineering", "Sourcing", "Finance", "HR"].map((d) => <option key={d} value={d} />)}</datalist>
      </Card>

      <Card title="Payroll details" action={user && <span className="text-xs text-muted">Credited to bank ₹{num(monthlyGross(s) - monthlyDeductions(s))} / month (gross ₹{num(monthlyGross(s))} − deductions ₹{num(monthlyDeductions(s))})</span>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="PAN"><input name="pan" defaultValue={v("pan")} maxLength={10} className={`${inputCls} uppercase`} placeholder="ABCDE1234F" /></Field>
          <Field label="Bank name"><input name="bankName" defaultValue={v("bankName")} className={inputCls} /></Field>
          <Field label="Bank account number" hint="Only the last 4 digits appear on salary slips."><input name="accountNumber" inputMode="numeric" defaultValue={v("accountNumber")} className={inputCls} /></Field>
        </div>
        <h3 className="mb-1 mt-6 text-sm font-semibold">Monthly salary structure (₹)</h3>
        <p className="mb-3 text-xs text-muted">Everything in the first four fields is paid into the employee’s bank account. Company-paid accommodation is <b>not</b> paid to the employee: it is shown on the slip for information only and never added to net pay.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {salaryFields.map(([k, label]) => (
            <Field key={k} label={label}><input name={k} inputMode="numeric" defaultValue={s[k as keyof typeof s] || ""} placeholder="0" className={inputCls} /></Field>
          ))}
        </div>
      </Card>
    </ActionForm>
  );
}
