import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { mailConfigured, sendInquiry } from "@/lib/mailer";

// Simple per-instance rate limit. For multi-instance production use a shared store (e.g. Upstash/Redis).
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60_000;
const MAX = 5;

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= MAX) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) fieldErrors[String(i.path[0])] ??= i.message;
    // A filled honeypot gets a generic failure with no hint.
    if (fieldErrors.website) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    return NextResponse.json({ error: "Please correct the highlighted fields.", fieldErrors }, { status: 422 });
  }

  const { website: _hp, ...data } = parsed.data;
  void _hp;

  // 1) Email (Gmail SMTP) when SMTP_USER / SMTP_PASS are set.
  if (mailConfigured()) {
    try {
      await sendInquiry(parsed.data);
    } catch (e) {
      console.error("[contact] email delivery failed", e);
      return NextResponse.json({ error: "We could not deliver your message. Please try again shortly." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  }

  // 2) Otherwise a JSON webhook (Zapier / Make / n8n / CRM) via CONTACT_WEBHOOK_URL.
  // With neither configured we refuse honestly instead of pretending the message was delivered.
  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (!hook) {
    console.error("[contact] no SMTP or CONTACT_WEBHOOK_URL configured; inquiry NOT delivered.");
    return NextResponse.json({ error: "Our inquiry system is not available right now. Please try again later." }, { status: 503 });
  }
  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, source: "uuo-website", receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
  } catch (e) {
    console.error("[contact] delivery failed", e);
    return NextResponse.json({ error: "We could not deliver your message. Please try again shortly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
