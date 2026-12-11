import nodemailer, { type Transporter } from "nodemailer";
import type { ContactInput } from "@/lib/contact-schema";
import { site } from "@/data/site";

/** Gmail / Google Workspace SMTP. Configured purely through environment variables (never committed). */
export function mailConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

// Google-style palette: Google Blue, neutral greys, Roboto/Google Sans stack, 8px radius.
const FONT = "'Google Sans',Roboto,Arial,Helvetica,sans-serif";
const BLUE = "#1a73e8";

function shell(preheader: string, body: string) {
  return `<!doctype html><html><body style="margin:0;padding:0;background:#f1f3f4;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f3f4;padding:24px 12px;"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #dadce0;border-radius:8px;font-family:${FONT};color:#202124;">
<tr><td style="padding:28px 32px 0;"><span style="font-size:22px;font-weight:500;color:${BLUE};letter-spacing:.2px;">UUO</span><span style="font-size:22px;color:#5f6368;"> Innovation</span></td></tr>
${body}
<tr><td style="padding:20px 32px 28px;border-top:1px solid #dadce0;font-size:12px;line-height:18px;color:#5f6368;">
© ${site.founded}–${new Date().getFullYear()} ${esc(site.name)}. All rights reserved.<br>You received this email because of an inquiry submitted at ${esc(site.url)}.
</td></tr></table></td></tr></table></body></html>`;
}

const button = (href: string, label: string) =>
  `<a href="${esc(href)}" style="display:inline-block;background:${BLUE};color:#ffffff;text-decoration:none;font-weight:500;font-size:14px;padding:10px 24px;border-radius:4px;">${esc(label)}</a>`;

function row(label: string, value: string) {
  return `<tr><td style="padding:10px 0;border-bottom:1px solid #e8eaed;width:140px;font-size:12px;color:#5f6368;text-transform:uppercase;letter-spacing:.6px;vertical-align:top;">${esc(label)}</td><td style="padding:10px 0;border-bottom:1px solid #e8eaed;font-size:14px;color:#202124;">${value}</td></tr>`;
}

function teamEmail(d: ContactInput) {
  const html = shell(`New ${d.inquiryType} inquiry from ${d.fullName}`, `
<tr><td style="padding:16px 32px 0;"><h1 style="margin:0;font-size:24px;line-height:32px;font-weight:400;">New website inquiry</h1>
<p style="margin:8px 0 0;font-size:14px;line-height:22px;color:#5f6368;">${esc(d.fullName)} from ${esc(d.company)} sent a <b>${esc(d.inquiryType)}</b> inquiry.</p></td></tr>
<tr><td style="padding:16px 32px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${row("Name", esc(d.fullName))}
${row("Email", `<a href="mailto:${esc(d.email)}" style="color:${BLUE};text-decoration:none;">${esc(d.email)}</a>`)}
${row("Company", esc(d.company))}
${row("Country", esc(d.country))}
${d.phone ? row("Phone", esc(d.phone)) : ""}
${row("Topic", esc(d.inquiryType))}
</table></td></tr>
<tr><td style="padding:20px 32px 0;"><div style="font-size:12px;color:#5f6368;text-transform:uppercase;letter-spacing:.6px;margin-bottom:8px;">Message</div>
<div style="background:#f8f9fa;border-radius:8px;padding:16px;font-size:14px;line-height:22px;white-space:pre-wrap;">${esc(d.message)}</div></td></tr>
<tr><td style="padding:24px 32px 24px;">${button(`mailto:${d.email}?subject=${encodeURIComponent("Re: your " + d.inquiryType + " inquiry")}`, "Reply to " + d.fullName.split(" ")[0])}</td></tr>`);
  const text = `New website inquiry\n\nName: ${d.fullName}\nEmail: ${d.email}\nCompany: ${d.company}\nCountry: ${d.country}\n${d.phone ? `Phone: ${d.phone}\n` : ""}Topic: ${d.inquiryType}\n\n${d.message}\n`;
  return { html, text };
}

function visitorEmail(d: ContactInput) {
  const first = d.fullName.split(" ")[0];
  const html = shell("We received your inquiry and will reply soon.", `
<tr><td style="padding:16px 32px 0;"><h1 style="margin:0;font-size:24px;line-height:32px;font-weight:400;">Thanks, ${esc(first)}. We got your message.</h1>
<p style="margin:12px 0 0;font-size:14px;line-height:22px;color:#3c4043;">Your <b>${esc(d.inquiryType)}</b> inquiry has reached the UUO Innovation team. We usually reply within 1–2 business days.</p></td></tr>
<tr><td style="padding:20px 32px 0;"><div style="font-size:12px;color:#5f6368;text-transform:uppercase;letter-spacing:.6px;margin-bottom:8px;">Your message</div>
<div style="background:#f8f9fa;border-radius:8px;padding:16px;font-size:14px;line-height:22px;color:#3c4043;white-space:pre-wrap;">${esc(d.message)}</div></td></tr>
<tr><td style="padding:24px 32px 24px;">${button(site.url, "Visit our website")}</td></tr>`);
  const text = `Hi ${first},\n\nThanks for contacting ${site.name}. We received your ${d.inquiryType} inquiry and will reply within 1-2 business days.\n\nYour message:\n${d.message}\n\n${site.url}\n`;
  return { html, text };
}

let transport: Transporter | undefined;
function getTransport() {
  return (transport ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: (process.env.SMTP_PORT || "465") === "465",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  }));
}

/** Sends the team notification (throws on failure) and a best-effort confirmation to the visitor. */
export async function sendInquiry(d: ContactInput) {
  const user = process.env.SMTP_USER as string;
  const from = { name: process.env.MAIL_FROM_NAME || "UUO", address: user };
  const to = process.env.MAIL_TO || user;
  const t = getTransport();

  const team = teamEmail(d);
  await t.sendMail({
    from, to,
    replyTo: { name: oneLine(d.fullName), address: d.email },
    subject: oneLine(`[UUO Website] ${d.inquiryType}: ${d.fullName}, ${d.company}`),
    html: team.html, text: team.text,
  });

  try {
    const v = visitorEmail(d);
    await t.sendMail({ from, to: d.email, replyTo: to, subject: "We received your inquiry — UUO Innovation", html: v.html, text: v.text });
  } catch (e) {
    console.error("[contact] confirmation email failed", e);
  }
}
