import type { DB, Leave, LeaveType } from "./types";

export const LEAVE_TYPES: { key: LeaveType; label: string }[] = [
  { key: "casual", label: "Casual Leave" },
  { key: "sick", label: "Sick Leave" },
  { key: "earned", label: "Earned Leave" },
  { key: "unpaid", label: "Leave without pay" },
];
export const leaveLabel = (t: LeaveType) => LEAVE_TYPES.find((x) => x.key === t)?.label ?? t;

export interface Balance { type: Exclude<LeaveType, "unpaid">; label: string; quota: number; used: number; pending: number; left: number }

/** Leave year is the calendar year. A request is counted in the year it starts. */
export function balances(db: DB, userId: string, year: string): Balance[] {
  const mine = db.leaves.filter((l) => l.userId === userId && l.from.startsWith(year));
  return (["casual", "sick", "earned"] as const).map((type) => {
    const quota = db.settings.leaveQuota[type];
    const used = mine.filter((l) => l.type === type && l.status === "approved").reduce((t, l) => t + l.days, 0);
    const pending = mine.filter((l) => l.type === type && l.status === "pending").reduce((t, l) => t + l.days, 0);
    return { type, label: leaveLabel(type), quota, used, pending, left: quota - used - pending };
  });
}

export const overlaps = (a: Leave, from: string, to: string) => a.from <= to && a.to >= from;
export const statusTone: Record<Leave["status"], string> = {
  pending: "amber", approved: "teal", rejected: "red", cancelled: "gray",
};
