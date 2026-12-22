import { daysInMonth } from "./dates";
import type { Line, SalarySlipData, SalaryStructure, User } from "./types";

export const EARNING_LABELS: [keyof SalaryStructure, string][] = [
  ["basic", "Basic Salary"], ["hra", "House Rent Allowance"], ["special", "Special Allowance"], ["otherAllowance", "Other Allowances"],
];
export const DEDUCTION_LABELS: [keyof SalaryStructure, string][] = [
  ["pf", "Provident Fund"], ["professionalTax", "Professional Tax"], ["tds", "Income Tax (TDS)"], ["otherDeduction", "Other Deductions"],
];

export const monthlyGross = (s: SalaryStructure) => s.basic + s.hra + s.special + s.otherAllowance;
export const monthlyDeductions = (s: SalaryStructure) => s.pf + s.professionalTax + s.tds + s.otherDeduction;

const lines = (s: SalaryStructure, labels: [keyof SalaryStructure, string][], factor = 1): Line[] =>
  labels.filter(([k]) => s[k] > 0).map(([k, label]) => ({ label, amount: Math.round(s[k] * factor) }));

/** Earnings are pro-rated for loss-of-pay days; statutory deductions are taken as configured. */
export function computeSlip(user: User, month: string, lopDays: number, remarks: string): SalarySlipData {
  const dim = daysInMonth(month);
  const lop = Math.min(Math.max(lopDays, 0), dim);
  const paidDays = dim - lop;
  const earnings = lines(user.salary, EARNING_LABELS, paidDays / dim);
  const deductions = lines(user.salary, DEDUCTION_LABELS);
  const benefits: Line[] = user.salary.accommodation > 0 ? [{ label: "Company-paid accommodation", amount: user.salary.accommodation }] : [];
  const gross = earnings.reduce((t, l) => t + l.amount, 0);
  const totalDeductions = deductions.reduce((t, l) => t + l.amount, 0);
  return {
    name: user.name, code: user.employeeCode, designation: user.designation, department: user.department, joinedOn: user.joinedOn,
    month, daysInMonth: dim, paidDays, lopDays: lop, earnings, deductions, benefits, gross, totalDeductions, net: gross - totalDeductions,
    pan: user.pan, bankName: user.bankName, accountMasked: user.accountNumber ? `XXXX${user.accountNumber.slice(-4)}` : "", remarks,
  };
}
