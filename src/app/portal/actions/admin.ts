"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { themeByKey } from "@/lib/portal/festive";
import { mutate, newId, audit, nextNumber, emptySalary } from "@/lib/portal/store";
import { requireAdmin } from "@/lib/portal/auth";
import { mailConfigured, sendPortalLogin } from "@/lib/mailer";
import { generatePassword, hashPassword } from "@/lib/portal/password";
import { computeSlip, EARNING_LABELS } from "@/lib/portal/payroll";
import { indiaHolidays } from "@/lib/portal/india-holidays";
import { addDays, isISODate, isMonth, monthLabel, shiftMonth, today } from "@/lib/portal/dates";
import type { ActionState, DB, PortalDoc, SalaryStructure, User, UserStatus } from "@/lib/portal/types";
import { firstIssue, int, pad, str } from "./util";

const refresh = () => revalidatePath("/portal", "layout");

/** Emails the login to the employee when SMTP is configured; otherwise (or on failure) the admin is told to share it by hand. */
async function emailLogin(to: string, name: string, password: string, reset: boolean): Promise<string> {
  if (!mailConfigured()) return "Email is not set up on the server, so share the login below yourself.";
  try {
    await sendPortalLogin({ to, name, password, reset });
    return `Login details were emailed to ${to}.`;
  } catch (e) {
    console.error("[portal] login email failed", e);
    return `Could not email ${to}; share the login below yourself.`;
  }
}

// ───────────────────────── employees ─────────────────────────

const SALARY_KEYS = ["basic", "hra", "special", "otherAllowance", "pf", "professionalTax", "tds", "otherDeduction", "accommodation"] as const;

function parseSalary(fd: FormData): SalaryStructure | string {
  const s = emptySalary();
  for (const k of SALARY_KEYS) {
    const v = int(fd, k);
    if (Number.isNaN(v) || v > 100_000_000) return "Salary amounts must be whole numbers (no decimals or symbols).";
    s[k] = v;
  }
  return s;
}

const profileSchema = z.object({
  name: z.string().min(2, "Enter the full name.").max(80),
  email: z.email("Enter a valid email address.").max(120),
  phone: z.string().max(20).regex(/^[0-9+\-\s()]*$/, "Phone may only contain digits, spaces, + and -."),
  designation: z.string().min(2, "Enter the designation.").max(80),
  department: z.string().min(2, "Enter the department.").max(60),
  location: z.string().max(80),
  employmentType: z.enum(["Full-time", "Part-time", "Intern", "Contract"]),
  joinedOn: z.string().refine(isISODate, "Enter a valid joining date."),
  manager: z.string().max(80),
  pan: z.string().regex(/^([A-Z]{5}[0-9]{4}[A-Z])?$/, "PAN must look like ABCDE1234F."),
  bankName: z.string().max(80),
  accountNumber: z.string().regex(/^(\d{6,20})?$/, "Account number must be 6–20 digits."),
});

function parseProfile(fd: FormData) {
  return profileSchema.safeParse({
    name: str(fd, "name"), email: str(fd, "email").toLowerCase(), phone: str(fd, "phone"), designation: str(fd, "designation"),
    department: str(fd, "department"), location: str(fd, "location"), employmentType: str(fd, "employmentType") || "Full-time",
    joinedOn: str(fd, "joinedOn"), manager: str(fd, "manager"), pan: str(fd, "pan").toUpperCase(), bankName: str(fd, "bankName"),
    accountNumber: str(fd, "accountNumber").replace(/\s/g, ""),
  });
}

export async function createEmployee(fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const parsed = parseProfile(fd);
  if (!parsed.success) return { error: firstIssue(parsed.error) };
  const salary = parseSalary(fd);
  if (typeof salary === "string") return { error: salary };
  const role = str(fd, "role") === "admin" ? "admin" : "employee";
  const password = generatePassword();
  const passwordHash = await hashPassword(password);

  let created: User | undefined;
  const result = await mutate((db) => {
    if (db.users.some((u) => u.email === parsed.data.email)) return { error: "A user with this email already exists." } as ActionState;
    const code = role === "admin" ? `ADM-${pad(nextNumber(db, "ADM"))}` : `UUO-${pad(nextNumber(db, "EMP"))}`;
    const user: User = {
      id: newId(), role, status: "active", employeeCode: code, ...parsed.data, passwordHash, sv: 1, mustChangePassword: true,
      exitedOn: "", salary, createdAt: new Date().toISOString(),
    };
    db.users.push(user);
    created = user;
    audit(db, admin.name, `Registered ${role} ${user.name} (${code})`);
    return { ok: `${user.name} registered as ${code}. They must change the password at first sign-in.`, secret: `Email: ${user.email}\nTemporary password: ${password}` } as ActionState;
  });
  refresh();
  if (created) result.ok += ` ${await emailLogin(created.email, created.name, password, false)}`;
  return result;
}

export async function updateEmployee(fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  const parsed = parseProfile(fd);
  if (!parsed.success) return { error: firstIssue(parsed.error) };
  const salary = parseSalary(fd);
  if (typeof salary === "string") return { error: salary };

  const result = await mutate((db) => {
    const u = db.users.find((x) => x.id === id);
    if (!u) return { error: "Employee not found." } as ActionState;
    if (db.users.some((x) => x.id !== id && x.email === parsed.data.email)) return { error: "Another user already has this email." } as ActionState;
    Object.assign(u, parsed.data, { salary });
    audit(db, admin.name, `Updated profile of ${u.name} (${u.employeeCode})`);
    return { ok: "Saved." } as ActionState;
  });
  refresh();
  return result;
}

export async function resetPassword(fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  const password = generatePassword();
  const passwordHash = await hashPassword(password);
  let target: { email: string; name: string } | undefined;
  const result = await mutate((db) => {
    const u = db.users.find((x) => x.id === id);
    if (!u) return { error: "Employee not found." } as ActionState;
    target = { email: u.email, name: u.name };
    u.passwordHash = passwordHash;
    u.sv += 1;
    u.mustChangePassword = true;
    audit(db, admin.name, `Reset password of ${u.name} (${u.employeeCode})`);
    return { ok: "Password reset. All their sessions were signed out.", secret: `Email: ${u.email}\nTemporary password: ${password}` } as ActionState;
  });
  refresh();
  if (target) result.ok += ` ${await emailLogin(target.email, target.name, password, true)}`;
  return result;
}

export async function setUserStatus(fd: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  const status = str(fd, "status") as UserStatus;
  if (!["active", "exited", "disabled"].includes(status) || id === admin.id) return;
  await mutate((db) => {
    const u = db.users.find((x) => x.id === id);
    if (!u) return;
    u.status = status;
    u.exitedOn = status === "exited" ? u.exitedOn || today() : "";
    u.sv += 1; // sign them out so the change applies immediately
    audit(db, admin.name, `Set ${u.name} (${u.employeeCode}) to ${status}`);
  });
  refresh();
}

/** Permanently removes the person, their leave history and every document issued to them. They can no longer sign in. */
export async function deleteEmployee(fd: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  if (id === admin.id) return;
  const removed = await mutate((db) => {
    const u = db.users.find((x) => x.id === id);
    if (!u) return false;
    if (u.role === "admin" && db.users.filter((x) => x.role === "admin").length <= 1) return false; // never delete the last admin
    db.users = db.users.filter((x) => x.id !== id);
    db.leaves = db.leaves.filter((l) => l.userId !== id);
    db.docs = db.docs.filter((d) => d.userId !== id);
    audit(db, admin.name, `Deleted ${u.name} (${u.employeeCode}) and all their records`);
    return true;
  });
  refresh();
  if (removed) redirect("/portal/admin/employees");
}

// ───────────────────────── leave ─────────────────────────

export async function decideLeave(fd: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  const decision = str(fd, "decision");
  if (decision !== "approved" && decision !== "rejected") return;
  const note = str(fd, "note").slice(0, 300);
  await mutate((db) => {
    const l = db.leaves.find((x) => x.id === id && x.status === "pending");
    if (!l) return;
    l.status = decision;
    l.note = note;
    l.decidedBy = admin.name;
    l.decidedAt = new Date().toISOString();
    const who = db.users.find((u) => u.id === l.userId)?.name ?? "employee";
    audit(db, admin.name, `${decision === "approved" ? "Approved" : "Rejected"} ${l.days}-day leave of ${who} (${l.from})`);
  });
  refresh();
}

// ───────────────────────── holidays ─────────────────────────

export async function addHoliday(fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const date = str(fd, "date");
  const name = str(fd, "name");
  const kind = str(fd, "kind");
  if (!isISODate(date)) return { error: "Choose a valid date." };
  if (name.length < 2 || name.length > 80) return { error: "Enter the holiday name." };
  if (!["national", "company", "optional"].includes(kind)) return { error: "Choose a holiday type." };
  const result = await mutate((db) => {
    if (db.holidays.some((h) => h.date === date)) return { error: "A holiday is already set on that date." } as ActionState;
    db.holidays.push({ id: newId(), date, name, kind: kind as "national" | "company" | "optional" });
    audit(db, admin.name, `Added holiday ${name} (${date})`);
    return { ok: `${name} added.` } as ActionState;
  });
  refresh();
  return result;
}

export async function deleteHoliday(fd: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  await mutate((db) => {
    const h = db.holidays.find((x) => x.id === id);
    if (!h) return;
    db.holidays = db.holidays.filter((x) => x.id !== id);
    audit(db, admin.name, `Removed holiday ${h.name} (${h.date})`);
  });
  refresh();
}

export async function addNationalHolidays(fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const year = str(fd, "year");
  if (!/^20\d{2}$/.test(year)) return { error: "Enter a year such as 2027." };
  const { list, complete } = indiaHolidays(year);
  const added = await mutate((db) => {
    let n = 0;
    for (const h of list) {
      if (db.holidays.some((x) => x.date === h.date)) continue;
      db.holidays.push({ id: newId(), date: h.date, name: h.name, kind: h.national ? "national" : "company" });
      n++;
    }
    if (n) audit(db, admin.name, `Added ${n} Indian holidays for ${year}`);
    return n;
  });
  refresh();
  const note = complete ? " Remove any your company does not observe." : ` Only the fixed-date holidays are known for ${year}; add the festival dates yourself.`;
  return { ok: added ? `Added ${added} holiday(s).${note}` : "Those dates are already in the calendar." };
}

// ───────────────────────── documents ─────────────────────────

const PREFIX = { "salary-slip": "SAL", "offer-letter": "OFR", "experience-letter": "EXP", "relieving-letter": "REL" } as const;

function docNumber(db: DB, kind: keyof typeof PREFIX): string {
  const year = today().slice(0, 4);
  return `UUO/${PREFIX[kind]}/${year}/${pad(nextNumber(db, `${PREFIX[kind]}-${year}`))}`;
}
const snap = (u: User) => ({ name: u.name, code: u.employeeCode, designation: u.designation, department: u.department, joinedOn: u.joinedOn });
const findEmployee = (db: DB, id: string) => db.users.find((u) => u.id === id && u.role === "employee");

export async function generateSalarySlip(fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const month = str(fd, "month");
  const lop = int(fd, "lop");
  const count = int(fd, "count") || 1;
  if (!isMonth(month)) return { error: "Choose the salary month." };
  if (Number.isNaN(lop) || lop > 31) return { error: "Loss-of-pay days must be a whole number between 0 and 31." };
  if (![1, 3, 6].includes(count)) return { error: "Choose how many months to generate." };
  const remarks = str(fd, "remarks").slice(0, 200);

  const result = await mutate((db): ActionState & { id?: string; made?: number } => {
    const u = findEmployee(db, str(fd, "employeeId"));
    if (!u) return { error: "Choose an employee." };
    if (u.salary.basic + u.salary.hra + u.salary.special + u.salary.otherAllowance <= 0) return { error: "Set this employee's salary structure first (Employees → open profile)." };
    // The chosen month plus the (count - 1) months before it, newest first. Loss-of-pay applies to the chosen month only.
    const months = Array.from({ length: count }, (_, i) => shiftMonth(month, -i));
    const made: string[] = [];
    const skipped: string[] = [];
    let lastId = "";
    for (const m of months) {
      const tooEarly = u.joinedOn && m < u.joinedOn.slice(0, 7);
      const exists = db.docs.some((d) => d.kind === "salary-slip" && d.userId === u.id && d.data.month === m);
      if (tooEarly || exists) { skipped.push(`${monthLabel(m)} (${tooEarly ? "before joining" : "already issued"})`); continue; }
      const doc: PortalDoc = { id: newId(), kind: "salary-slip", userId: u.id, number: docNumber(db, "salary-slip"), issuedOn: today(), issuedBy: admin.name, data: computeSlip(u, m, m === month ? lop : 0, m === month ? remarks : "") };
      db.docs.push(doc);
      made.push(m);
      lastId = doc.id;
    }
    if (made.length === 0) return { error: `Nothing to issue: ${skipped.join(", ")}. Delete an existing slip first to re-issue it.` };
    audit(db, admin.name, `Issued ${made.length} salary slip(s) (${made.sort().join(", ")}) to ${u.name}`);
    return { ok: "Issued.", id: made.length === 1 ? lastId : "", made: made.length, secret: undefined };
  });
  refresh();
  if (result.made === 1 && result.id) redirect(`/portal/document/${result.id}`);
  if (result.made) redirect(`/portal/admin/employees/${str(fd, "employeeId")}`);
  return result;
}

export async function generateOfferLetter(fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const designation = str(fd, "designation");
  const location = str(fd, "location");
  const reportingTo = str(fd, "reportingTo");
  const ctc = int(fd, "ctcAnnual");
  const joiningOn = str(fd, "joiningOn");
  const validTill = str(fd, "validTill");
  const probation = int(fd, "probationMonths");
  const notice = int(fd, "noticeDays");
  if (designation.length < 2) return { error: "Enter the designation." };
  if (!ctc || Number.isNaN(ctc)) return { error: "Enter the annual CTC in rupees." };
  if (!isISODate(joiningOn)) return { error: "Choose the joining date." };
  if (!isISODate(validTill)) return { error: "Choose the date until which the offer is valid." };
  if (Number.isNaN(probation) || probation > 12 || Number.isNaN(notice) || notice > 180) return { error: "Probation (0–12 months) and notice period (0–180 days) must be whole numbers." };

  const result = await mutate((db): ActionState & { id?: string } => {
    const u = findEmployee(db, str(fd, "employeeId"));
    if (!u) return { error: "Choose an employee." };
    const breakup = EARNING_LABELS.filter(([k]) => u.salary[k] > 0).map(([k, label]) => ({ label, amount: u.salary[k] }));
    const doc: PortalDoc = {
      id: newId(), kind: "offer-letter", userId: u.id, number: docNumber(db, "offer-letter"), issuedOn: today(), issuedBy: admin.name,
      data: { ...snap(u), designation, location, employmentType: u.employmentType, ctcAnnual: ctc, breakup, accommodation: u.salary.accommodation, joiningOn, probationMonths: probation, noticeDays: notice, reportingTo, validTill, email: u.email },
    };
    db.docs.push(doc);
    audit(db, admin.name, `Issued offer letter to ${u.name}`);
    return { ok: "Issued.", id: doc.id };
  });
  refresh();
  if (result.id) redirect(`/portal/document/${result.id}`);
  return result;
}

export async function generateExperienceLetter(fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const from = str(fd, "from");
  const to = str(fd, "to");
  const designation = str(fd, "designation");
  if (!isISODate(from) || !isISODate(to)) return { error: "Choose the employment start and end dates." };
  if (to < from) return { error: "The end date cannot be before the start date." };
  if (designation.length < 2) return { error: "Enter the designation held." };

  const result = await mutate((db): ActionState & { id?: string } => {
    const u = findEmployee(db, str(fd, "employeeId"));
    if (!u) return { error: "Choose an employee." };
    const doc: PortalDoc = {
      id: newId(), kind: "experience-letter", userId: u.id, number: docNumber(db, "experience-letter"), issuedOn: today(), issuedBy: admin.name,
      data: { ...snap(u), designation, from, to, remarks: str(fd, "remarks").slice(0, 300) },
    };
    db.docs.push(doc);
    audit(db, admin.name, `Issued experience letter to ${u.name}`);
    return { ok: "Issued.", id: doc.id };
  });
  refresh();
  if (result.id) redirect(`/portal/document/${result.id}`);
  return result;
}

export async function generateRelievingLetter(fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const resignedOn = str(fd, "resignedOn");
  const lastDay = str(fd, "lastDay");
  if (!isISODate(resignedOn) || !isISODate(lastDay)) return { error: "Choose the resignation date and last working day." };
  if (lastDay < resignedOn) return { error: "The last working day cannot be before the resignation date." };
  const markExited = fd.get("markExited") === "on";

  const result = await mutate((db): ActionState & { id?: string } => {
    const u = findEmployee(db, str(fd, "employeeId"));
    if (!u) return { error: "Choose an employee." };
    const doc: PortalDoc = {
      id: newId(), kind: "relieving-letter", userId: u.id, number: docNumber(db, "relieving-letter"), issuedOn: today(), issuedBy: admin.name,
      data: { ...snap(u), resignedOn, lastDay },
    };
    db.docs.push(doc);
    if (markExited) { u.status = "exited"; u.exitedOn = lastDay; u.sv += 1; }
    audit(db, admin.name, `Issued relieving letter to ${u.name}${markExited ? " and marked as exited" : ""}`);
    return { ok: "Issued.", id: doc.id };
  });
  refresh();
  if (result.id) redirect(`/portal/document/${result.id}`);
  return result;
}

export async function deleteDocument(fd: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  await mutate((db) => {
    const d = db.docs.find((x) => x.id === id);
    if (!d) return;
    db.docs = db.docs.filter((x) => x.id !== id);
    audit(db, admin.name, `Deleted ${d.kind} ${d.number}`);
  });
  refresh();
}

// ───────────────────────── announcements & settings ─────────────────────────

export async function postAnnouncement(fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const title = str(fd, "title");
  const body = str(fd, "body");
  if (title.length < 3 || title.length > 100) return { error: "Enter a title (3–100 characters)." };
  if (body.length < 3 || body.length > 2000) return { error: "Enter the message (up to 2000 characters)." };
  const theme = str(fd, "theme");
  if (theme && !themeByKey(theme)) return { error: "Choose a valid festival animation." };
  const onSite = str(fd, "onSite") === "on";
  const until = str(fd, "siteUntil");
  if (onSite && !theme) return { error: "Choose a festival animation to show this on the public website." };
  if (onSite && (!isISODate(until) || until < today())) return { error: "Choose a “show until” date that is today or later." };
  await mutate((db) => {
    db.announcements.unshift({ id: newId(), title, body, createdAt: new Date().toISOString(), by: admin.name, ...(theme ? { theme } : {}), ...(onSite ? { siteUntil: until } : {}) });
    audit(db, admin.name, `Posted announcement “${title}”`);
  });
  refresh();
  return { ok: onSite ? `Posted. Employees see it on their dashboard and visitors see it on the public website until ${until}.` : "Posted. Employees see it on their dashboard." };
}

export async function setAnnouncementSite(fd: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  const on = str(fd, "on") === "1";
  await mutate((db) => {
    const a = db.announcements.find((x) => x.id === id);
    if (!a || !a.theme) return;
    if (on) a.siteUntil = addDays(today(), 7); else delete a.siteUntil;
    audit(db, admin.name, `${on ? "Showed" : "Removed"} announcement “${a.title}” ${on ? "on" : "from"} the public website`);
  });
  refresh();
  revalidatePath("/", "layout");
}

export async function deleteAnnouncement(fd: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  await mutate((db) => {
    const a = db.announcements.find((x) => x.id === id);
    if (!a) return;
    db.announcements = db.announcements.filter((x) => x.id !== id);
    audit(db, admin.name, `Removed announcement “${a.title}”`);
  });
  refresh();
}

export async function saveSettings(fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const q = { casual: int(fd, "casual"), sick: int(fd, "sick"), earned: int(fd, "earned") };
  const notice = int(fd, "noticeDays");
  if ([...Object.values(q), notice].some((n) => Number.isNaN(n) || n > 365)) return { error: "Leave quotas and notice period must be whole numbers (0–365)." };
  const weeklyOffs = fd.getAll("weeklyOffs").map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n <= 6);
  await mutate((db) => {
    db.settings = {
      ...db.settings,
      signatoryName: str(fd, "signatoryName").slice(0, 80),
      signatoryTitle: str(fd, "signatoryTitle").slice(0, 80) || "Authorised Signatory",
      cin: str(fd, "cin").slice(0, 30),
      noticeDays: notice,
      weeklyOffs,
      leaveQuota: q,
    };
    audit(db, admin.name, "Updated company settings");
  });
  refresh();
  return { ok: "Settings saved." };
}
