import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { DATA_DIR, audit, getDb, mutate, newId } from "@/lib/portal/store";
import { RESUME_MAX, RESUME_TYPES } from "@/lib/portal/careers";
import { sendApplicationEmails } from "@/lib/mailer";

// Per-instance rate limit, same approach as /api/contact.
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60_000;
const MAX = 5;

const schema = z.object({
  jobId: z.string().min(1),
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().toLowerCase().email("Please enter a valid email address").max(160),
  phone: z.string().trim().max(30).regex(/^[+()\d\s-]*$/, "Phone may only contain digits, spaces, + ( ) -"),
  link: z.string().trim().max(300).refine((v) => v === "" || /^https?:\/\/\S+$/i.test(v), "Link must start with http:// or https://"),
  note: z.string().trim().max(2000),
  website: z.string().max(0),
});

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= MAX) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let form: FormData;
  try { form = await req.formData(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  const parsed = schema.safeParse({
    jobId: String(form.get("jobId") ?? ""), name: String(form.get("name") ?? ""), email: String(form.get("email") ?? ""),
    phone: String(form.get("phone") ?? ""), link: String(form.get("link") ?? ""), note: String(form.get("note") ?? ""), website: String(form.get("website") ?? ""),
  });
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) fieldErrors[String(i.path[0])] ??= i.message;
    if (fieldErrors.website) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    return NextResponse.json({ error: "Please correct the highlighted fields.", fieldErrors }, { status: 422 });
  }
  const d = parsed.data;

  const job = (await getDb()).jobs.find((j) => j.id === d.jobId && j.status === "open");
  if (!job) return NextResponse.json({ error: "This position is no longer open." }, { status: 404 });

  const file = form.get("resume");
  let ext = "";
  let bytes: Buffer | null = null;
  if (file instanceof File && file.size > 0) {
    ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    const type = RESUME_TYPES[ext];
    if (!type) return NextResponse.json({ error: "Please upload your resume as a PDF, DOC or DOCX file.", fieldErrors: { resume: "PDF, DOC or DOCX only" } }, { status: 422 });
    if (file.size > RESUME_MAX) return NextResponse.json({ error: "The resume is too large (2 MB maximum).", fieldErrors: { resume: "2 MB maximum" } }, { status: 422 });
    bytes = Buffer.from(await file.arrayBuffer());
    if (!type.magic.every((b, i) => bytes![i] === b)) return NextResponse.json({ error: "That file does not look like a valid resume.", fieldErrors: { resume: "Not a valid PDF/DOC/DOCX" } }, { status: 422 });
  }
  if (!bytes && !d.link) return NextResponse.json({ error: "Please upload your resume or share a link to your profile.", fieldErrors: { resume: "Upload a resume or add a link" } }, { status: 422 });

  const id = newId();
  const stored = bytes ? `${crypto.randomUUID()}.${ext}` : "";
  if (bytes) {
    await fs.mkdir(path.join(DATA_DIR, "resumes"), { recursive: true, mode: 0o700 });
    await fs.writeFile(path.join(DATA_DIR, "resumes", stored), bytes, { mode: 0o600 });
  }
  const duplicate = await mutate((db) => {
    if (db.applications.some((a) => a.jobId === job.id && a.email === d.email)) return true;
    db.applications.unshift({
      id, jobId: job.id, jobTitle: job.title, name: d.name, email: d.email, phone: d.phone, link: d.link, note: d.note,
      resumeFile: stored, resumeName: bytes && file instanceof File ? file.name.slice(0, 120) : "", status: "new", adminNotes: "", createdAt: new Date().toISOString(),
    });
    audit(db, "Website", `New application from ${d.name} for ${job.title}`);
    return false;
  });
  if (duplicate) {
    if (stored) await fs.rm(path.join(DATA_DIR, "resumes", stored), { force: true });
    return NextResponse.json({ error: "You have already applied for this position. We will be in touch." }, { status: 409 });
  }

  await sendApplicationEmails({ name: d.name, email: d.email, phone: d.phone, link: d.link, note: d.note, jobTitle: job.title, hasResume: Boolean(stored) });
  return NextResponse.json({ ok: true });
}
