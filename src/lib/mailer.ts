import nodemailer, { type Transporter } from "nodemailer";
import type { ContactInput } from "@/lib/contact-schema";
import { site } from "@/data/site";

/** Gmail / Google Workspace SMTP. Configured purely through environment variables (never committed). */
export function mailConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

// Brand palette (matches the website and the three-colour UUO logo).
const FONT = "'Google Sans',Roboto,'Segoe UI',Arial,Helvetica,sans-serif";
const INK = "#0b1b33";
const MUTED = "#52607a";
const LINE = "#e3e7ee";
const RED = "#d62839";
const TEAL = "#1fa6a6";
const ORANGE = "#f28c1c";

/** Absolute URL: email clients cannot load relative images. Logo is served from the live website. */
const LOGO = `${site.url}/logos/uuo-logo-480.png`;

function shell(preheader: string, hero: string, body: string, note = "This email was sent because of an inquiry submitted on our website.") {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(site.name)}</title></head>
<body style="margin:0;padding:0;background:#eef1f6;-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${esc(preheader)}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef1f6;"><tr><td align="center" style="padding:28px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#ffffff;border-radius:12px;overflow:hidden;font-family:${FONT};color:${INK};box-shadow:0 1px 3px rgba(11,27,51,.12);">
<tr><td style="padding:0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td width="34%" height="5" style="background:${RED};font-size:0;line-height:0;">&nbsp;</td><td width="33%" height="5" style="background:${TEAL};font-size:0;line-height:0;">&nbsp;</td><td width="33%" height="5" style="background:${ORANGE};font-size:0;line-height:0;">&nbsp;</td>
</tr></table></td></tr>
<tr><td style="padding:28px 36px 8px;"><a href="${esc(site.url)}" style="text-decoration:none;"><img src="${LOGO}" width="120" alt="UUO Innovation" style="display:block;border:0;outline:none;height:auto;width:120px;max-width:120px;"></a></td></tr>
${hero}
${body}
<tr><td style="padding:24px 36px 30px;background:#f7f9fc;border-top:1px solid ${LINE};font-size:12px;line-height:19px;color:${MUTED};">
<b style="color:${INK};">${esc(site.name)}</b><br>Parent company of napEazy, BulkBuyers and Adihuman<br>
<a href="${esc(site.url)}" style="color:${RED};text-decoration:none;">${esc(site.url.replace(/^https?:\/\//, ""))}</a><br><br>
© ${site.founded} ${esc(site.name)}. All rights reserved.<br>${esc(note)}
</td></tr></table></td></tr></table></body></html>`;
}

const heroBlock = (badge: string, title: string, sub: string) => `
<tr><td style="padding:12px 36px 0;">
<span style="display:inline-block;background:#fdecee;color:${RED};font-size:12px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;padding:5px 12px;border-radius:999px;">${esc(badge)}</span>
<h1 style="margin:14px 0 0;font-size:26px;line-height:34px;font-weight:700;color:${INK};">${title}</h1>
<p style="margin:10px 0 0;font-size:15px;line-height:24px;color:${MUTED};">${sub}</p></td></tr>`;

// "Bulletproof" button: a table cell, so it renders in Outlook too.
const button = (href: string, label: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:${RED};border-radius:8px;"><a href="${esc(href)}" style="display:inline-block;padding:13px 28px;font-family:${FONT};font-size:15px;font-weight:700;color:#ffffff;text-decoration:none;">${esc(label)}</a></td></tr></table>`;

function row(label: string, value: string) {
  return `<tr><td style="padding:11px 0;border-bottom:1px solid ${LINE};width:120px;font-size:12px;font-weight:700;color:${MUTED};text-transform:uppercase;letter-spacing:.7px;vertical-align:top;">${esc(label)}</td><td style="padding:11px 0;border-bottom:1px solid ${LINE};font-size:15px;line-height:22px;color:${INK};">${value}</td></tr>`;
}

const messageBox = (label: string, text: string) => `
<tr><td style="padding:22px 36px 0;"><div style="font-size:12px;font-weight:700;color:${MUTED};text-transform:uppercase;letter-spacing:.7px;margin-bottom:8px;">${esc(label)}</div>
<div style="background:#f7f9fc;border-left:4px solid ${TEAL};border-radius:6px;padding:16px 18px;font-size:15px;line-height:24px;color:${INK};white-space:pre-wrap;">${esc(text)}</div></td></tr>`;

function teamEmail(d: ContactInput) {
  const html = shell(
    `New ${d.inquiryType} inquiry from ${d.fullName}${d.company ? ` (${d.company})` : ""}`,
    heroBlock("New inquiry", "You have a new website inquiry", `<b style="color:${INK};">${esc(d.fullName)}</b> ${d.company ? `from <b style="color:${INK};">${esc(d.company)}</b> ` : ""}wants to talk about <b style="color:${INK};">${esc(d.inquiryType)}</b>.`),
    `<tr><td style="padding:18px 36px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${LINE};">
${row("Name", esc(d.fullName))}
${row("Email", `<a href="mailto:${esc(d.email)}" style="color:${RED};text-decoration:none;">${esc(d.email)}</a>`)}
${d.company ? row("Company", esc(d.company)) : ""}
${d.phone ? row("Phone", `<a href="tel:${esc(d.phone.replace(/[^+\d]/g, ""))}" style="color:${RED};text-decoration:none;">${esc(d.phone)}</a>`) : ""}
${row("Topic", esc(d.inquiryType))}
</table></td></tr>
${messageBox("Message", d.message)}
<tr><td style="padding:26px 36px 32px;">${button(`mailto:${d.email}?subject=${encodeURIComponent("Re: your " + d.inquiryType + " inquiry")}`, "Reply to " + d.fullName.split(" ")[0])}
<p style="margin:14px 0 0;font-size:12px;color:${MUTED};">Or just reply to this email. It goes straight to the sender.</p></td></tr>`,
  );
  const text = `New website inquiry\n\nName: ${d.fullName}\nEmail: ${d.email}\n${d.company ? `Company: ${d.company}\n` : ""}${d.phone ? `Phone: ${d.phone}\n` : ""}Topic: ${d.inquiryType}\n\n${d.message}\n`;
  return { html, text };
}

function visitorEmail(d: ContactInput) {
  const first = d.fullName.split(" ")[0];
  const html = shell(
    "We received your inquiry and will reply soon.",
    heroBlock("Message received", `Thank you, ${esc(first)}`, `Your <b style="color:${INK};">${esc(d.inquiryType)}</b> inquiry has reached the UUO Innovation team. We usually reply within 1–2 business days.`),
    `${messageBox("Your message", d.message)}
<tr><td style="padding:22px 36px 0;"><div style="font-size:12px;font-weight:700;color:${MUTED};text-transform:uppercase;letter-spacing:.7px;margin-bottom:6px;">What happens next</div>
<table role="presentation" cellpadding="0" cellspacing="0" style="font-size:15px;line-height:24px;color:${INK};">
<tr><td style="padding:3px 12px 3px 0;color:${RED};font-weight:700;">1</td><td>Our team reviews your requirement.</td></tr>
<tr><td style="padding:3px 12px 3px 0;color:${TEAL};font-weight:700;">2</td><td>We reply to <b>${esc(d.email)}</b>.</td></tr>
<tr><td style="padding:3px 12px 3px 0;color:${ORANGE};font-weight:700;">3</td><td>We agree the next steps together.</td></tr></table></td></tr>
<tr><td style="padding:26px 36px 32px;">${button(site.url, "Visit our website")}</td></tr>`,
  );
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
    subject: oneLine(`[UUO Website] ${d.inquiryType}: ${d.fullName}${d.company ? `, ${d.company}` : ""}`),
    html: team.html, text: team.text,
  });

  try {
    const v = visitorEmail(d);
    await t.sendMail({ from, to: d.email, replyTo: to, subject: "We received your inquiry — UUO Innovation", html: v.html, text: v.text });
  } catch (e) {
    console.error("[contact] confirmation email failed", e);
  }
}

/** Emails a new / reset portal login to the employee. Throws on failure so the admin can fall back to sharing it manually. */
export async function sendPortalLogin(opts: { to: string; name: string; password: string; reset?: boolean }) {
  const user = process.env.SMTP_USER as string;
  const first = opts.name.split(" ")[0];
  const url = `${(process.env.PORTAL_URL || site.url).replace(/\/$/, "")}/portal/login`;
  const html = shell(
    `Your ${site.short} team portal login`,
    heroBlock(opts.reset ? "Password reset" : "Welcome aboard", opts.reset ? `Your password was reset, ${esc(first)}` : `Welcome to UUO, ${esc(first)}`, "Use the details below to sign in to the team portal. You will be asked to choose your own password straight away."),
    `<tr><td style="padding:18px 36px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${LINE};">
${row("Email", esc(opts.to))}
${row("Password", `<span style="font-family:Consolas,Menlo,monospace;font-size:16px;font-weight:700;background:#f7f9fc;padding:3px 8px;border-radius:4px;">${esc(opts.password)}</span>`)}
</table></td></tr>
<tr><td style="padding:26px 36px 8px;">${button(url, "Sign in to the portal")}</td></tr>
<tr><td style="padding:12px 36px 32px;font-size:13px;line-height:21px;color:${MUTED};">This is a temporary password. Please do not share it, and delete this email once you have changed it.</td></tr>`,
    "This email was sent because an administrator created or reset your team portal account.",
  );
  const text = `Hi ${first},\n\n${opts.reset ? "Your portal password was reset." : `Welcome to ${site.name}.`} Sign in at ${url}\n\nEmail: ${opts.to}\nTemporary password: ${opts.password}\n\nYou will be asked to choose your own password at first sign-in. Please do not share this email.\n`;
  await getTransport().sendMail({
    from: { name: process.env.MAIL_FROM_NAME || "UUO", address: user },
    to: opts.to,
    replyTo: process.env.MAIL_TO || user,
    subject: opts.reset ? "Your UUO team portal password was reset" : "Your UUO team portal login",
    html, text,
  });
}

/** Tells the team about a new job application and thanks the applicant. Both are best-effort: the application is already saved. */
export async function sendApplicationEmails(a: { name: string; email: string; phone: string; link: string; note: string; jobTitle: string; hasResume: boolean }) {
  if (!mailConfigured()) return;
  const user = process.env.SMTP_USER as string;
  const from = { name: process.env.MAIL_FROM_NAME || "UUO", address: user };
  const t = getTransport();
  const portal = `${(process.env.PORTAL_URL || site.url).replace(/\/$/, "")}/portal/admin/careers`;
  try {
    const html = shell(
      `New application: ${a.name} for ${a.jobTitle}`,
      heroBlock("New application", `${esc(a.name)} applied for ${esc(a.jobTitle)}`, "Review the application, download the resume and get in touch from the admin portal."),
      `<tr><td style="padding:18px 36px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${LINE};">
${row("Name", esc(a.name))}${row("Email", `<a href="mailto:${esc(a.email)}" style="color:${RED};text-decoration:none;">${esc(a.email)}</a>`)}
${a.phone ? row("Phone", esc(a.phone)) : ""}${a.link ? row("Link", `<a href="${esc(a.link)}" style="color:${RED};">${esc(a.link)}</a>`) : ""}${row("Resume", a.hasResume ? "Attached in the portal" : "Not uploaded")}
</table></td></tr>${a.note ? messageBox("Note from the candidate", a.note) : ""}
<tr><td style="padding:26px 36px 32px;">${button(portal, "Open applications")}</td></tr>`,
      "This email was sent because someone applied for a job on our careers page.",
    );
    await t.sendMail({ from, to: process.env.MAIL_TO || user, replyTo: { name: oneLine(a.name), address: a.email }, subject: oneLine(`[UUO Careers] ${a.jobTitle}: ${a.name}`), html, text: `${a.name} <${a.email}> applied for ${a.jobTitle}.\n\nReview: ${portal}\n` });
  } catch (e) {
    console.error("[careers] team notification failed", e);
  }
  try {
    const first = a.name.split(" ")[0];
    const html = shell(
      "We received your application.",
      heroBlock("Application received", `Thank you, ${esc(first)}`, `We have your application for <b style="color:${INK};">${esc(a.jobTitle)}</b>. If your profile matches, our team will contact you at this email address.`),
      `<tr><td style="padding:26px 36px 32px;">${button(`${site.url}/careers`, "See other openings")}</td></tr>`,
      "This email was sent because you applied for a job on our careers page.",
    );
    await t.sendMail({ from, to: a.email, replyTo: process.env.MAIL_TO || user, subject: `We received your application — ${a.jobTitle}`, html, text: `Hi ${first},\n\nWe received your application for ${a.jobTitle} at ${site.name}. If your profile matches, we will contact you at this email address.\n` });
  } catch (e) {
    console.error("[careers] applicant confirmation failed", e);
  }
}

/** A message from the admin portal to a job applicant. Throws on failure. */
export async function sendCandidateEmail(opts: { to: string; name: string; subject: string; message: string }) {
  const user = process.env.SMTP_USER as string;
  const first = opts.name.split(" ")[0];
  const html = shell(
    oneLine(opts.subject),
    `<tr><td style="padding:12px 36px 0;"><p style="margin:0;font-size:15px;line-height:24px;">Hi ${esc(first)},</p></td></tr>`,
    `${messageBox("", opts.message)}<tr><td style="padding:18px 36px 30px;font-size:14px;line-height:22px;color:${MUTED};">Simply reply to this email to reach us.<br><b style="color:${INK};">${esc(site.name)}</b></td></tr>`,
    "This email was sent in reply to your job application.",
  );
  await getTransport().sendMail({
    from: { name: process.env.MAIL_FROM_NAME || "UUO", address: user },
    to: opts.to,
    replyTo: process.env.MAIL_TO || user,
    subject: oneLine(opts.subject),
    html,
    text: `Hi ${first},\n\n${opts.message}\n\n${site.name}\n`,
  });
}
