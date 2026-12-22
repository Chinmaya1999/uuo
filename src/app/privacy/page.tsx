import Link from "next/link";
import { Section, wrap } from "@/components/ui/Section";
import { pageMeta } from "@/lib/seo";
import { site } from "@/data/site";

export const metadata = pageMeta("Privacy Policy", "How UUO Innovation handles information submitted through this website.", "/privacy");

const sections: { title: string; body: string[] }[] = [
  {
    title: "1. Who we are",
    body: [
      `This website is operated by ${site.name} (“UUO Innovation”, “we”, “us”). This policy explains what personal information we collect through this website, why, and the choices you have. It is written to be consistent with the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023 of India.`,
    ],
  },
  {
    title: "2. Information we collect",
    body: [
      "Enquiry form: your name, email address, company, phone number and the message you write.",
      "Job applications: your name, email, phone, the role you apply for, any message, and the résumé file you upload.",
      "Team portal (employees only): account details, employment and salary records, leave records and HR documents that the company keeps about its own staff.",
      "Technical data: our servers keep standard logs (such as IP address, browser type and pages requested) for security and to keep the site working. The team portal uses a single essential cookie to keep you signed in. We do not use advertising cookies.",
    ],
  },
  {
    title: "3. How we use it",
    body: [
      "We use the information you give us only to reply to your enquiry, to assess and contact job applicants, to run employment and payroll records for our staff, to keep the website secure, and to meet our legal obligations. We do not sell your personal information.",
    ],
  },
  {
    title: "4. Who can see it",
    body: [
      "Enquiries and applications are visible to authorised UUO Innovation staff. We use trusted service providers to run the website, host our servers and send email on our behalf; they may process data only for those purposes. We may disclose information when the law requires it or to protect our rights and users.",
    ],
  },
  {
    title: "5. How long we keep it",
    body: [
      "We keep enquiries and job applications only as long as needed for the purpose they were sent for, and for a reasonable period afterwards in case a suitable role opens. Employee records are kept for as long as employment lasts and for the period the law requires after that. You can ask us to delete your information sooner (see section 7).",
    ],
  },
  {
    title: "6. Security",
    body: [
      "We protect information with encrypted connections (HTTPS), hashed passwords, access limited to authorised staff and restricted file storage. No system is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    title: "7. Your rights",
    body: [
      `You may ask us to tell you what information we hold about you, to correct it, or to delete it, and you may withdraw consent you gave us. Write to ${site.contact.email} and we will respond within a reasonable time. If you are not satisfied, you may complain to the Data Protection Board of India once it is in operation.`,
    ],
  },
  {
    title: "8. Children",
    body: ["This website is not meant for children under 18, and we do not knowingly collect their information."],
  },
  {
    title: "9. Links to other websites",
    body: ["Other websites we link to have their own privacy practices. We are not responsible for them."],
  },
  {
    title: "10. Changes to this policy",
    body: ["We may update this policy from time to time. The latest version is always on this page with its date."],
  },
  {
    title: "11. Contact us",
    body: [`${site.name}, ${site.contact.address}. Email: ${site.contact.email}.`],
  },
];

export default function Privacy() {
  return (
    <Section className="py-16 sm:py-20">
      <div className={`${wrap} max-w-3xl space-y-6 text-muted`}>
        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">Privacy Policy</h1>
          <p className="mt-2 text-sm">Last updated: December 2026</p>
        </div>
        {sections.map((s) => (
          <section key={s.title} className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">{s.title}</h2>
            {s.body.map((p) => <p key={p}>{p}</p>)}
          </section>
        ))}
        <p>See also our <Link href="/terms" className="underline">Terms &amp; Conditions</Link>.</p>
      </div>
    </Section>
  );
}
