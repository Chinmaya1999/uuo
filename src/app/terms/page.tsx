import Link from "next/link";
import { Section, wrap } from "@/components/ui/Section";
import { pageMeta } from "@/lib/seo";
import { site } from "@/data/site";

export const metadata = pageMeta("Terms & Conditions", "Terms of use for the UUO Innovation website.", "/terms");

const sections: { title: string; body: string[] }[] = [
  {
    title: "1. About these terms",
    body: [
      `This website is operated by ${site.name} (“UUO Innovation”, “we”, “us”), a company registered in India. By visiting or using this website you agree to these Terms & Conditions. If you do not agree, please do not use the website.`,
    ],
  },
  {
    title: "2. Use of the website",
    body: [
      "You may use this website only for lawful purposes. You must not misuse it, attempt to gain unauthorised access to it or to the systems connected to it, introduce malware, send automated or excessive requests, or copy or scrape its content in bulk.",
      "Information on this website is provided for general information. We may change, suspend or remove any part of it at any time without notice.",
    ],
  },
  {
    title: "3. Intellectual property",
    body: [
      "All content on this website, including text, logos, graphics, images and design, belongs to UUO Innovation or its licensors and is protected by Indian and international intellectual property laws. You may view and print pages for your own personal or internal business use. You may not reproduce, distribute, modify or use our name, logos or content commercially without our written permission.",
    ],
  },
  {
    title: "4. Enquiries and information you send us",
    body: [
      "When you send an enquiry or apply for a job through this website, you must give accurate information. We use the details you submit to respond to you and to assess applications, as described in our Privacy Policy.",
      "Sending an enquiry does not create a contract, a client relationship or an offer of employment. Any services or employment are agreed only in a separate written agreement signed by us.",
    ],
  },
  {
    title: "5. Careers",
    body: [
      "Job openings listed on this website may be changed, paused or withdrawn at any time. We do not charge candidates any fee at any stage of recruitment. If anyone asks you for money in our name, please report it to us at the email address below.",
    ],
  },
  {
    title: "6. Employee and team portal",
    body: [
      "The team portal is for authorised UUO Innovation employees and administrators only. Login details are personal and must not be shared. Access is monitored and logged, and any misuse may lead to disciplinary and legal action.",
    ],
  },
  {
    title: "7. Third-party links",
    body: [
      "This website may link to websites run by others. We do not control them and are not responsible for their content, availability or practices.",
    ],
  },
  {
    title: "8. Disclaimer and limitation of liability",
    body: [
      "This website and its content are provided “as is” without warranties of any kind, to the fullest extent permitted by law. We do not guarantee that the website will be uninterrupted, secure or error-free.",
      "To the extent permitted by law, UUO Innovation is not liable for any indirect or consequential loss, or for loss of profit, data or business, arising from your use of this website. Nothing in these terms limits liability that cannot be limited under applicable law.",
    ],
  },
  {
    title: "9. Governing law",
    body: [
      "These terms are governed by the laws of India. The courts at Bengaluru, Karnataka have exclusive jurisdiction over any dispute arising from them.",
    ],
  },
  {
    title: "10. Changes to these terms",
    body: [
      "We may update these terms from time to time. The updated version applies from the date it is published on this page. Continuing to use the website means you accept the updated terms.",
    ],
  },
  {
    title: "11. Contact us",
    body: [`Questions about these terms can be sent to ${site.contact.email}, or by post to ${site.contact.address}.`],
  },
];

export default function Terms() {
  return (
    <Section className="py-16 sm:py-20">
      <div className={`${wrap} max-w-3xl space-y-6 text-muted`}>
        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">Terms &amp; Conditions</h1>
          <p className="mt-2 text-sm">Last updated: December 2026</p>
        </div>
        {sections.map((s) => (
          <section key={s.title} className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">{s.title}</h2>
            {s.body.map((p) => <p key={p}>{p}</p>)}
          </section>
        ))}
        <p>See also our <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
      </div>
    </Section>
  );
}
