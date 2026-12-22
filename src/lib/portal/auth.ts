import crypto from "crypto";
import { cache } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "./store";
import type { Role, User } from "./types";

const COOKIE = "uuo_session";
const MAX_AGE = 60 * 60 * 12; // 12 hours

function secret(): string {
  const s = process.env.AUTH_SECRET;
  if (s && s.length >= 16) return s;
  if (process.env.NODE_ENV === "production") throw new Error("AUTH_SECRET (16+ characters) must be set to use the team portal.");
  return "dev-only-secret-do-not-use-in-production";
}
const sign = (body: string) => crypto.createHmac("sha256", secret()).update(body).digest("base64url");

export async function startSession(user: User) {
  const body = Buffer.from(JSON.stringify({ u: user.id, v: user.sv, e: Date.now() + MAX_AGE * 1000 })).toString("base64url");
  (await cookies()).set(COOKIE, `${body}.${sign(body)}`, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: MAX_AGE,
  });
}
export async function endSession() {
  (await cookies()).delete(COOKIE);
}

/** The signed-in user, or null. Re-checks the database every request so disabling an account or resetting a password takes effect at once. */
export const getUser = cache(async (): Promise<User | null> => {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return null;
  const [body, sig] = raw.split(".");
  if (!body || !sig) return null;
  const expected = Buffer.from(sign(body));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !crypto.timingSafeEqual(expected, given)) return null;
  try {
    const { u, v, e } = JSON.parse(Buffer.from(body, "base64url").toString()) as { u: string; v: number; e: number };
    if (typeof e !== "number" || e < Date.now()) return null;
    const user = (await getDb()).users.find((x) => x.id === u);
    if (!user || user.sv !== v || user.status === "disabled") return null;
    return user;
  } catch {
    return null;
  }
});

/** Every protected page AND every server action must call one of these: layouts do not re-run on client navigation. */
export async function requireRole(role: Role, opts: { allowExited?: boolean } = {}): Promise<User> {
  const user = await getUser();
  if (!user) redirect("/portal/login");
  if (user.role !== role) redirect("/portal");
  if (user.mustChangePassword) redirect("/portal/change-password");
  if (role === "employee" && user.status === "exited" && !opts.allowExited) redirect("/portal/employee/documents");
  return user;
}
export const requireAdmin = () => requireRole("admin");
export const requireEmployee = (opts?: { allowExited?: boolean }) => requireRole("employee", opts);

// ---- login throttling (per server instance) ----
const attempts = new Map<string, { n: number; first: number }>();
const WINDOW = 15 * 60_000;
const LIMIT = 8;

export async function clientKey(email: string): Promise<string> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  return `${ip}|${email}`;
}
export function throttled(key: string): boolean {
  const a = attempts.get(key);
  if (!a || Date.now() - a.first > WINDOW) return false;
  return a.n >= LIMIT;
}
export function recordFailure(key: string) {
  const a = attempts.get(key);
  if (!a || Date.now() - a.first > WINDOW) attempts.set(key, { n: 1, first: Date.now() });
  else a.n++;
  if (attempts.size > 5000) attempts.clear();
}
export const clearFailures = (key: string) => void attempts.delete(key);
