"use server";

import { revalidatePath } from "next/cache";
import { getDb, mutate, newId, audit } from "@/lib/portal/store";
import { requireEmployee } from "@/lib/portal/auth";
import { balances, overlaps, LEAVE_TYPES } from "@/lib/portal/leave";
import { isISODate, today, workingDays, addDays } from "@/lib/portal/dates";
import type { ActionState, LeaveType } from "@/lib/portal/types";
import { str } from "./util";

export async function applyLeave(fd: FormData): Promise<ActionState> {
  const me = await requireEmployee();
  const type = str(fd, "type") as LeaveType;
  const from = str(fd, "from");
  const to = str(fd, "to") || from;
  const reason = str(fd, "reason");

  if (!LEAVE_TYPES.some((t) => t.key === type)) return { error: "Choose a leave type." };
  if (!isISODate(from) || !isISODate(to)) return { error: "Choose valid dates." };
  if (to < from) return { error: "The end date cannot be before the start date." };
  if (from < addDays(today(), -30)) return { error: "Leave can be applied for dates up to 30 days in the past." };
  if (to > addDays(from, 180)) return { error: "A single request cannot be longer than 180 days." };
  if (reason.length < 3) return { error: "Please give a short reason." };
  if (reason.length > 500) return { error: "Reason is too long (500 characters max)." };

  const db = await getDb();
  const holidays = new Set(db.holidays.map((h) => h.date));
  const days = workingDays(from, to, db.settings.weeklyOffs, holidays);
  if (days === 0) return { error: "That range has no working days (weekly offs and holidays are not counted)." };
  if (db.leaves.some((l) => l.userId === me.id && (l.status === "pending" || l.status === "approved") && overlaps(l, from, to)))
    return { error: "You already have a leave request covering some of these dates." };
  if (type !== "unpaid") {
    const left = balances(db, me.id, from.slice(0, 4)).find((b) => b.type === type)?.left ?? 0;
    if (days > left) return { error: `You only have ${left} day(s) of ${LEAVE_TYPES.find((t) => t.key === type)?.label} left for ${from.slice(0, 4)}. Choose another type or leave without pay.` };
  }

  await mutate((d) => {
    d.leaves.push({ id: newId(), userId: me.id, type, from, to, days, reason, status: "pending", note: "", decidedBy: "", decidedAt: "", createdAt: new Date().toISOString() });
    audit(d, me.name, `Applied for ${days} day(s) ${type} leave from ${from}`);
  });
  revalidatePath("/portal", "layout");
  return { ok: `Request sent for ${days} working day${days === 1 ? "" : "s"}. You will see the decision here.` };
}

export async function cancelLeave(fd: FormData): Promise<void> {
  const me = await requireEmployee();
  const id = str(fd, "id");
  await mutate((d) => {
    const l = d.leaves.find((x) => x.id === id && x.userId === me.id && x.status === "pending");
    if (!l) return;
    l.status = "cancelled";
    audit(d, me.name, `Cancelled leave request from ${l.from}`);
  });
  revalidatePath("/portal", "layout");
}
