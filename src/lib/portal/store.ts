import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { cache } from "react";
import type { DB, Settings, SalaryStructure, User } from "./types";
import { hashPassword } from "./password";

/**
 * Tiny JSON-file database. Fine for a company's HR data (tens to a few hundred people, single server).
 * Writes are serialised and atomic (temp file + rename). Point DATA_DIR at a persistent volume in production
 * and back that folder up. Move to Postgres if you ever run more than one server instance.
 */
const DIR = process.env.DATA_DIR || path.join(process.cwd(), ".data");
const FILE = path.join(DIR, "portal.json");
export const DATA_DIR = DIR;

export const emptySalary = (): SalaryStructure => ({ basic: 0, hra: 0, special: 0, otherAllowance: 0, pf: 0, professionalTax: 0, tds: 0, otherDeduction: 0, accommodation: 0 });

const defaultSettings = (): Settings => ({
  signatoryName: "",
  signatoryTitle: "Authorised Signatory",
  cin: "",
  noticeDays: 30,
  weeklyOffs: [0],
  leaveQuota: { casual: 12, sick: 8, earned: 15 },
});

const freshDb = (): DB => ({
  version: 1, users: [], leaves: [], holidays: [], docs: [], announcements: [], jobs: [], articles: [], applications: [], audit: [], settings: defaultSettings(), counters: {},
});

export const newId = () => crypto.randomUUID();

/** First admin comes from ADMIN_EMAIL / ADMIN_PASSWORD (+ optional ADMIN_NAME) the first time the database is created. */
async function bootstrapAdmin(db: DB) {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (db.users.length > 0 || !email || !password) return false;
  const admin: User = {
    id: newId(), role: "admin", status: "active", employeeCode: "ADMIN", name: process.env.ADMIN_NAME?.trim() || "Administrator", email,
    passwordHash: await hashPassword(password), sv: 1, mustChangePassword: false, phone: "", designation: "Administrator", department: "Management",
    location: "", employmentType: "Full-time", joinedOn: "", exitedOn: "", manager: "", pan: "", bankName: "", accountNumber: "",
    salary: emptySalary(), createdAt: new Date().toISOString(),
  };
  db.users.push(admin);
  return true;
}

async function writeDb(db: DB) {
  await fs.mkdir(DIR, { recursive: true, mode: 0o700 });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(db, null, 2), { mode: 0o600 });
  await fs.rename(tmp, FILE);
}

async function readDb(): Promise<DB> {
  let db: DB;
  try {
    db = JSON.parse(await fs.readFile(FILE, "utf8")) as DB;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
    db = freshDb();
  }
  db.jobs ??= [];
  db.articles ??= [];
  db.applications ??= [];
  for (const u of db.users) u.salary.accommodation ??= 0;
  // Forward-compatible defaults for fields added later.
  db.settings = { ...defaultSettings(), ...db.settings, leaveQuota: { ...defaultSettings().leaveQuota, ...db.settings?.leaveQuota } };
  return db;
}

let queue: Promise<unknown> = Promise.resolve();

/** Read-only snapshot, de-duplicated within one request. Do not read it again after mutating in the same request. */
export const getDb = cache(async (): Promise<DB> => {
  const db = await readDb();
  if (await bootstrapAdmin(db)) return mutate(() => undefined).then(() => readDb());
  return db;
});

/** Serialised read-modify-write. Whatever `fn` returns is passed back to the caller. */
export function mutate<T>(fn: (db: DB) => T | Promise<T>): Promise<T> {
  const run = async () => {
    const db = await readDb();
    await bootstrapAdmin(db);
    const result = await fn(db);
    await writeDb(db);
    return result;
  };
  const next = queue.then(run, run);
  queue = next.catch(() => undefined);
  return next;
}

export function audit(db: DB, actor: string, action: string) {
  db.audit.unshift({ id: newId(), at: new Date().toISOString(), actor, action });
  if (db.audit.length > 500) db.audit.length = 500;
}

/** Next sequential number for a counter key, e.g. nextNumber(db, "EMP") -> 1, 2, 3 … */
export function nextNumber(db: DB, key: string): number {
  db.counters[key] = (db.counters[key] ?? 0) + 1;
  return db.counters[key];
}
