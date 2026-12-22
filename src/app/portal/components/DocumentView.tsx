import Image from "next/image";
import { site } from "@/data/site";
import { fmtLongDate, monthLabel } from "@/lib/portal/dates";
import { num, rupeesInWords } from "@/lib/portal/money";
import { loadSeal } from "@/lib/portal/seal";
import type { Line, PortalDoc, Settings } from "@/lib/portal/types";

type Seal = { src: string; ratio: number } | null;

/**
 * Printable documents on company letterhead. Content comes from the snapshot stored when the document was issued,
 * so editing an employee later never alters a letter that was already given out.
 * Letter wording is a standard template: have HR / counsel review it for your company before relying on it.
 */

function Letterhead({ settings }: { settings: Settings }) {
  return (
    <header className="flex items-start justify-between gap-4 border-b-2 border-[#ef0037] pb-4">
      <Image src="/logos/uuo-logo-480.png" unoptimized alt="UUO Innovation" width={110} height={36} style={{ width: 110, height: "auto" }} />
      <div className="text-right text-[12px] leading-snug text-neutral-600">
        <p className="text-sm font-bold text-neutral-900">{site.name}</p>
        <p>{site.contact.address}</p>
        {settings.cin && <p>CIN: {settings.cin}</p>}
        <p>{site.contact.email}</p>
      </div>
    </header>
  );
}

function Signature({ settings, heading, seal }: { settings: Settings; heading?: string; seal: Seal }) {
  return (
    <div className="mt-10 break-inside-avoid">
      {heading && <p className="mb-2 border-b-2 border-neutral-800 pb-1 text-[12px] font-bold uppercase">{heading}</p>}
      <p>For {site.name}</p>
      {seal ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={seal.src} alt="Authorised signature and company stamp" width={230} height={Math.round(230 / seal.ratio)} className="my-1 block" style={{ width: 230, height: "auto" }} />
      ) : <div className="h-16" />}
      {settings.signatoryName && <p className="font-semibold">{settings.signatoryName}</p>}
      <p className="text-neutral-600">{settings.signatoryTitle}</p>
    </div>
  );
}

const Meta = ({ number, date }: { number: string; date: string }) => (
  <div className="mt-6 flex justify-between text-[13px] text-neutral-700"><span>Ref: {number}</span><span>Date: {fmtLongDate(date)}</span></div>
);
const Title = ({ children }: { children: React.ReactNode }) => <h2 className="my-6 text-center text-lg font-bold uppercase tracking-wide underline underline-offset-4">{children}</h2>;

function Money({ lines, total, totalLabel }: { lines: Line[]; total: number; totalLabel: string }) {
  return (
    <table className="w-full text-[13px]">
      <tbody>
        {lines.map((l) => <tr key={l.label} className="border-b border-neutral-200"><td className="py-1.5">{l.label}</td><td className="py-1.5 text-right tabular-nums">{num(l.amount)}</td></tr>)}
        <tr className="font-semibold"><td className="py-1.5">{totalLabel}</td><td className="py-1.5 text-right tabular-nums">{num(total)}</td></tr>
      </tbody>
    </table>
  );
}

export async function DocumentView({ doc, settings }: { doc: PortalDoc; settings: Settings }) {
  const seal = await loadSeal();
  return (
    <article className="mx-auto w-full max-w-[820px] bg-white p-8 text-[14px] leading-relaxed text-neutral-900 shadow-xl print:max-w-none print:p-0 print:shadow-none sm:p-12">
      {doc.kind !== "salary-slip" && <Letterhead settings={settings} />}
      <Body doc={doc} settings={settings} seal={seal} />
    </article>
  );
}

function Body({ doc, settings, seal }: { doc: PortalDoc; settings: Settings; seal: Seal }) {
  switch (doc.kind) {
    case "salary-slip":
      return <SalarySlip doc={doc} settings={settings} seal={seal} />;
    case "offer-letter": {
      const d = doc.data;
      return (
        <>
          <Meta number={doc.number} date={doc.issuedOn} />
          <p className="mt-6">To,<br /><b>{d.name}</b><br />{d.email}</p>
          <Title>Offer of employment</Title>
          <p>Dear {d.name},</p>
          <p className="mt-3">We are pleased to offer you the position of <b>{d.designation}</b> in the <b>{d.department}</b> department at {site.name} (“the Company”), on a {d.employmentType.toLowerCase()} basis, based at {d.location || "our Bengaluru office"}. Your employee ID will be <b>{d.code}</b>.</p>
          <ol className="mt-3 list-decimal space-y-2 pl-6">
            <li><b>Date of joining:</b> {fmtLongDate(d.joiningOn)}.</li>
            <li><b>Compensation:</b> Your annual cost to company (CTC) will be <b>₹{num(d.ctcAnnual)}</b> ({rupeesInWords(d.ctcAnnual)}), subject to statutory deductions and applicable tax. The monthly break-up is in the annexure.</li>
            {(d.accommodation ?? 0) > 0 && <li><b>Accommodation:</b> The Company will provide accommodation for you and pay its cost of <b>₹{num(d.accommodation!)}</b> per month directly. This amount is a Company-paid benefit; it is not credited to your bank account.</li>}
            {d.reportingTo && <li><b>Reporting:</b> You will report to {d.reportingTo}.</li>}
            {d.probationMonths > 0 && <li><b>Probation:</b> You will be on probation for {d.probationMonths} month{d.probationMonths === 1 ? "" : "s"} from your date of joining, after which your confirmation will be subject to a satisfactory performance review.</li>}
            {d.noticeDays > 0 && <li><b>Notice period:</b> Either party may end the employment by giving {d.noticeDays} days’ written notice, or salary in lieu of notice.</li>}
            <li><b>Conditions:</b> This offer is subject to satisfactory verification of your documents and references, and to your compliance with Company policies, including confidentiality and protection of Company intellectual property.</li>
          </ol>
          <p className="mt-3">This offer is valid until <b>{fmtLongDate(d.validTill)}</b>. Please sign and return a copy of this letter to confirm your acceptance.</p>
          <p className="mt-3">We look forward to welcoming you to UUO Innovation.</p>
          <Signature settings={settings} seal={seal} />
          {(d.breakup.length > 0 || (d.accommodation ?? 0) > 0) && (
            <section className="mt-10 break-before-page">
              <h3 className="mb-2 font-bold">Annexure — monthly compensation break-up</h3>
              <Money lines={d.breakup} total={d.breakup.reduce((t, l) => t + l.amount, 0)} totalLabel="Gross monthly (₹)" />
              {(d.accommodation ?? 0) > 0 && (
                <p className="mt-3 text-[13px]"><b>Company-paid accommodation: ₹{num(d.accommodation!)} per month</b> — paid directly by the Company to the provider. It is not part of the amount credited to your bank account.</p>
              )}
              <p className="mt-2 text-[12px] text-neutral-500">Figures in rupees per month. Statutory contributions and tax are deducted as per law.</p>
            </section>
          )}
          <div className="mt-10 border-t border-neutral-300 pt-4 text-[13px]">
            <p className="font-semibold">Acceptance</p>
            <p className="mt-1">I, {d.name}, accept the above offer and will join on {fmtLongDate(d.joiningOn)}.</p>
            <div className="mt-8 flex justify-between"><span>Signature: ____________________</span><span>Date: ______________</span></div>
          </div>
        </>
      );
    }
    case "experience-letter": {
      const d = doc.data;
      return (
        <>
          <Meta number={doc.number} date={doc.issuedOn} />
          <Title>Experience certificate</Title>
          <p className="font-semibold">To whom it may concern</p>
          <p className="mt-4">This is to certify that <b>{d.name}</b> (Employee ID: {d.code}) was employed with {site.name} as <b>{d.designation}</b> in the {d.department} department from <b>{fmtLongDate(d.from)}</b> to <b>{fmtLongDate(d.to)}</b>.</p>
          {d.remarks && <p className="mt-3">{d.remarks}</p>}
          <p className="mt-3">We thank {d.name} for the contribution made to the Company and wish them every success in their future endeavours.</p>
          <Signature settings={settings} seal={seal} />
        </>
      );
    }
    case "relieving-letter": {
      const d = doc.data;
      return (
        <>
          <Meta number={doc.number} date={doc.issuedOn} />
          <p className="mt-6">To,<br /><b>{d.name}</b><br />Employee ID: {d.code}</p>
          <Title>Relieving letter</Title>
          <p>Dear {d.name},</p>
          <p className="mt-3">This is with reference to your resignation dated <b>{fmtLongDate(d.resignedOn)}</b> from the position of <b>{d.designation}</b> in the {d.department} department. Your resignation has been accepted, and you stand relieved from the services of {site.name} with effect from the close of business hours on <b>{fmtLongDate(d.lastDay)}</b>.</p>
          <p className="mt-3">Your full and final settlement will be processed as per Company policy, subject to the return of all Company property and clearance of dues, if any. You continue to remain bound by your confidentiality obligations after leaving the Company.</p>
          <p className="mt-3">We thank you for your service and wish you the very best for the future.</p>
          <Signature settings={settings} seal={seal} />
        </>
      );
    }
  }
}

/** Simple bordered pay slip: employee details, earnings | deductions side by side, net pay, signatures. */
function SalarySlip({ doc, settings, seal }: { doc: Extract<PortalDoc, { kind: "salary-slip" }>; settings: Settings; seal: Seal }) {
  const d = doc.data;
  const rows = Math.max(d.earnings.length, d.deductions.length, 1);
  const cell = "border border-neutral-800 px-2 py-1";
  const info: [string, string, string, string][] = [
    ["Employee Name", d.name, "Total Working Days", String(d.daysInMonth)],
    ["Employee ID", d.code, "LOP Days", String(d.lopDays)],
    ["Designation", d.designation, "Paid Days", String(d.paidDays)],
    ["Department", d.department, "Bank Name", d.bankName || "—"],
    ["Date of Joining", fmtLongDate(d.joinedOn), "Bank A/c No", d.accountMasked || "—"],
    ["PAN", d.pan || "—", "Gross Salary", num(d.gross)],
  ];
  return (
    <>
      <table className="w-full border-collapse text-[13px]">
        <colgroup><col className="w-[26%]" /><col className="w-[28%]" /><col className="w-[26%]" /><col className="w-[20%]" /></colgroup>
        <tbody>
          <tr>
            <td colSpan={4} className={`${cell} font-bold`}>
              <div className="flex items-center justify-between gap-3">
                <div><p>{site.name}</p><p className="font-semibold">{site.contact.address.replace(`${site.name}, `, "")}</p>{settings.cin && <p className="font-normal">CIN: {settings.cin}</p>}</div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logos/uuo-logo-480.png" alt="UUO Innovation" width={70} height={23} style={{ width: 70, height: "auto" }} />
              </div>
            </td>
          </tr>
          <tr><td colSpan={4} className={`${cell} bg-neutral-100 text-center font-bold`}>Pay Slip {monthLabel(d.month)}</td></tr>
          {info.map(([a, b, c, e]) => (
            <tr key={a}><td className={cell}>{a}</td><td className={cell}>{b}</td><td className={cell}>{c}</td><td className={cell}>{e}</td></tr>
          ))}
          <tr><td colSpan={2} className={`${cell} text-center font-bold`}>Earnings</td><td colSpan={2} className={`${cell} text-center font-bold`}>Deductions</td></tr>
          {Array.from({ length: rows }, (_, i) => (
            <tr key={i}>
              <td className={cell}>{d.earnings[i]?.label ?? ""}</td><td className={cell}>{d.earnings[i] ? `₹${num(d.earnings[i].amount)}` : ""}</td>
              <td className={cell}>{d.deductions[i]?.label ?? ""}</td><td className={cell}>{d.deductions[i] ? `₹${num(d.deductions[i].amount)}` : ""}</td>
            </tr>
          ))}
          <tr>
            <td className={cell}>Gross Salary</td><td className={cell}>₹{num(d.gross)}</td>
            <td className={cell}>Total Deductions</td><td className={cell}>₹{num(d.totalDeductions)}</td>
          </tr>
          <tr><td colSpan={3} className={`${cell} text-center font-bold`}>Net Pay (credited to bank account)</td><td className={`${cell} font-bold`}>₹{num(d.net)}</td></tr>
          <tr><td className={`${cell} text-right`}>Amount in Words</td><td colSpan={3} className={`${cell} text-center`}>{rupeesInWords(d.net)}</td></tr>
          {d.benefits?.map((b) => (
            <tr key={b.label}>
              <td colSpan={3} className={cell}>{b.label} — provided by the company, not credited to the employee’s account and not part of net pay</td>
              <td className={cell}>₹{num(b.amount)}</td>
            </tr>
          ))}
          {d.remarks && <tr><td className={cell}>Remarks</td><td colSpan={3} className={cell}>{d.remarks}</td></tr>}
        </tbody>
      </table>

      <div className="mt-10 grid grid-cols-2 gap-10 text-[13px]">
        <div className="break-inside-avoid">
          {seal ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={seal.src} alt="Authorised signature and company stamp" width={210} height={Math.round(210 / seal.ratio)} className="block" style={{ width: 210, height: "auto" }} />
          ) : <div className="h-16" />}
          <div className="w-56 border-t border-neutral-800 pt-1">Employer Signature{settings.signatoryName && <span className="block font-semibold">{settings.signatoryName}</span>}</div>
        </div>
        <div className="flex flex-col justify-end"><div className="ml-auto w-56 border-t border-neutral-800 pt-1 text-right">Employee Signature</div></div>
      </div>
      <p className="mt-6 text-[11px] text-neutral-500">Ref: {doc.number}</p>
    </>
  );
}
