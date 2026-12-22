"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getDb, mutate, audit } from "@/lib/portal/store";
import { hashPassword, verifyPassword, passwordOk, PASSWORD_RULE } from "@/lib/portal/password";
import { clearFailures, clientKey, endSession, getUser, recordFailure, startSession, throttled } from "@/lib/portal/auth";
import type { ActionState } from "@/lib/portal/types";
import { firstIssue, str } from "./util";

const DUMMY = "s1$00000000000000000000000000000000$" + "0".repeat(128);

export async function login(fd: FormData): Promise<ActionState> {
  const parsed = z.object({ email: z.email("Enter a valid email address."), password: z.string().min(1, "Enter your password.") })
    .safeParse({ email: str(fd, "email").toLowerCase(), password: String(fd.get("password") ?? "") });
  if (!parsed.success) return { error: firstIssue(parsed.error) };
  const { email, password } = parsed.data;

  const key = await clientKey(email);
  if (throttled(key)) return { error: "Too many attempts. Please wait 15 minutes and try again." };

  const user = (await getDb()).users.find((u) => u.email === email);
  const valid = await verifyPassword(password, user?.passwordHash ?? DUMMY);
  if (!user || !valid) {
    recordFailure(key);
    return { error: "Incorrect email or password." };
  }
  if (user.status === "disabled") return { error: "This account is disabled. Please contact HR." };
  clearFailures(key);
  await startSession(user);
  redirect(user.mustChangePassword ? "/portal/change-password" : user.role === "admin" ? "/portal/admin" : "/portal/employee");
}

export async function logout() {
  await endSession();
  redirect("/portal/login");
}

export async function changePassword(fd: FormData): Promise<ActionState> {
  const me = await getUser();
  if (!me) redirect("/portal/login");
  const current = String(fd.get("current") ?? "");
  const next = String(fd.get("next") ?? "");
  if (next !== String(fd.get("confirm") ?? "")) return { error: "The new passwords do not match." };
  if (!passwordOk(next)) return { error: `New password: ${PASSWORD_RULE}` };
  if (next === current) return { error: "Choose a password different from the current one." };
  if (!(await verifyPassword(current, me.passwordHash))) return { error: "Your current password is incorrect." };

  const passwordHash = await hashPassword(next);
  const updated = await mutate((db) => {
    const u = db.users.find((x) => x.id === me.id);
    if (!u) return null;
    u.passwordHash = passwordHash;
    u.sv += 1;
    u.mustChangePassword = false;
    audit(db, u.name, "Changed own password");
    return u;
  });
  if (!updated) redirect("/portal/login");
  await startSession(updated); // old sessions die with the version bump; keep this one
  revalidatePath("/portal", "layout");
  redirect(updated.role === "admin" ? "/portal/admin" : "/portal/employee");
}
