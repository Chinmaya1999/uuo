"use server";

import { promises as fs } from "fs";
import path from "path";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { DATA_DIR, audit, mutate, newId } from "@/lib/portal/store";
import { requireAdmin } from "@/lib/portal/auth";
import { APP_STATUSES, JOB_TYPES, slugify } from "@/lib/portal/careers";
import { mailConfigured, sendCandidateEmail } from "@/lib/mailer";
import type { ActionState, ApplicationStatus, Job } from "@/lib/portal/types";
import { str } from "./util";

const refresh = () => {
  revalidatePath("/portal", "layout");
  revalidatePath("/careers", "layout"); // public pages pick up changes straight away
};

function parseJob(fd: FormData): Omit<Job, "id" | "slug" | "createdAt"> | string {
  const j = {
    title: str(fd, "title"), department: str(fd, "department"), location: str(fd, "location"), type: str(fd, "type"),
    experience: str(fd, "experience"), description: str(fd, "description"), requirements: str(fd, "requirements"),
    status: (str(fd, "status") === "closed" ? "closed" : "open") as Job["status"],
  };
  if (j.title.length < 3 || j.title.length > 100) return "Enter the job title (3–100 characters).";
  if (j.department.length < 2) return "Enter the department.";
  if (!JOB_TYPES.includes(j.type)) return "Choose the job type.";
  if (j.description.length < 20) return "Describe the role (at least 20 characters).";
  if (j.description.length > 6000 || j.requirements.length > 4000) return "The description or requirements are too long.";
  return j;
}

export async function createJob(fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const j = parseJob(fd);
  if (typeof j === "string") return { error: j };
  const id = newId();
  await mutate((db) => {
    let slug = slugify(j.title);
    if (db.jobs.some((x) => x.slug === slug)) slug = `${slug}-${id.slice(0, 4)}`;
    db.jobs.unshift({ id, slug, createdAt: new Date().toISOString(), ...j });
    audit(db, admin.name, `Created job opening “${j.title}”`);
  });
  refresh();
  redirect(`/portal/admin/careers/openings/${id}`);
}

export async function updateJob(fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  const j = parseJob(fd);
  if (typeof j === "string") return { error: j };
  const result = await mutate((db) => {
    const x = db.jobs.find((y) => y.id === id);
    if (!x) return { error: "Opening not found." } as ActionState;
    Object.assign(x, j); // the slug stays the same so shared links keep working
    for (const a of db.applications) if (a.jobId === id) a.jobTitle = j.title;
    audit(db, admin.name, `Updated job opening “${j.title}”`);
    return { ok: "Saved. The careers page is updated." } as ActionState;
  });
  refresh();
  return result;
}

export async function setJobStatus(fd: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  const status = str(fd, "status") === "closed" ? "closed" : "open";
  await mutate((db) => {
    const x = db.jobs.find((y) => y.id === id);
    if (!x) return;
    x.status = status;
    audit(db, admin.name, `${status === "open" ? "Reopened" : "Closed"} job opening “${x.title}”`);
  });
  refresh();
}

export async function deleteJob(fd: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  const gone = await mutate((db) => {
    const x = db.jobs.find((y) => y.id === id);
    if (!x) return false;
    db.jobs = db.jobs.filter((y) => y.id !== id); // applications are kept and still show the job title
    audit(db, admin.name, `Deleted job opening “${x.title}”`);
    return true;
  });
  refresh();
  if (gone) redirect("/portal/admin/careers/openings");
}

export async function updateApplication(fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  const status = str(fd, "status") as ApplicationStatus;
  if (!APP_STATUSES.some((s) => s.key === status)) return { error: "Choose a status." };
  const notes = str(fd, "adminNotes").slice(0, 2000);
  const result = await mutate((db) => {
    const a = db.applications.find((x) => x.id === id);
    if (!a) return { error: "Application not found." } as ActionState;
    a.status = status;
    a.adminNotes = notes;
    audit(db, admin.name, `Marked ${a.name}’s application (${a.jobTitle}) as ${status}`);
    return { ok: "Saved." } as ActionState;
  });
  refresh();
  return result;
}

export async function emailApplicant(fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  const subject = str(fd, "subject");
  const message = str(fd, "message");
  if (subject.length < 3 || subject.length > 150) return { error: "Enter a subject." };
  if (message.length < 10 || message.length > 4000) return { error: "Write a message (10–4000 characters)." };
  if (!mailConfigured()) return { error: "Email is not set up on the server. Use the email link above to write from your own mail app." };

  const target = await mutate((db) => {
    const a = db.applications.find((x) => x.id === id);
    return a ? { email: a.email, name: a.name } : null;
  });
  if (!target) return { error: "Application not found." };
  try {
    await sendCandidateEmail({ to: target.email, name: target.name, subject, message });
  } catch (e) {
    console.error("[careers] candidate email failed", e);
    return { error: `Could not send the email to ${target.email}. Please try again or use your own mail app.` };
  }
  await mutate((db) => {
    const a = db.applications.find((x) => x.id === id);
    if (!a) return;
    if (a.status === "new") a.status = "contacted";
    audit(db, admin.name, `Emailed ${a.name} about ${a.jobTitle}`);
  });
  refresh();
  return { ok: `Email sent to ${target.email}.` };
}

export async function deleteApplication(fd: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  const file = await mutate((db) => {
    const a = db.applications.find((x) => x.id === id);
    if (!a) return "";
    db.applications = db.applications.filter((x) => x.id !== id);
    audit(db, admin.name, `Deleted application of ${a.name} (${a.jobTitle})`);
    return a.resumeFile;
  });
  if (file && /^[0-9a-f-]+\.(pdf|docx?|DOCX?)$/.test(file)) await fs.rm(path.join(DATA_DIR, "resumes", file), { force: true });
  refresh();
}
