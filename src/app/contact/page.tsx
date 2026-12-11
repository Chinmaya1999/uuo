import { PageHero } from "@/components/ui/PageHero";
import { Section, pad, wrap } from "@/components/ui/Section";
import { ContactForm } from "@/components/sections/ContactForm";
import { VentureLogo } from "@/components/sections/Home";
import { ventures } from "@/data/ventures";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { inquiryTypes } from "@/lib/contact-schema";

export const metadata = pageMeta("Contact UUO Innovation", "Contact UUO Innovation Private Limited for partnerships, products, global sourcing and corporate gifting enquiries.", "/contact");

export default async function Contact({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const defaultType = inquiryTypes.find((t) => t === type) ?? "";
  const { email, phone, address } = site.contact;
  return (
    <>
      <PageHero crumbs={[{ label: "Contact" }]} title="Contact us" intro="Tell us about your requirement. Our team will reply by email." />
      <Section className={pad}>
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16`}>
          <div className="relative"><h2 className="mb-6 text-2xl font-bold">Send an inquiry</h2><ContactForm defaultType={defaultType} /></div>
          <aside className="space-y-8">
            {(email || phone || address) && (
              <div>
                <h2 className="text-xl font-bold">UUO Innovation</h2>
                <div className="mt-3 space-y-1.5 text-muted">
                  {email && <p><a className="hover:text-brand" href={`mailto:${email}`}>{email}</a></p>}
                  {phone && <p><a className="hover:text-brand" href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></p>}
                  {address && <p>{address}</p>}
                </div>
              </div>
            )}
            <div>
              <h2 className="text-xl font-bold">Looking for a specific business?</h2>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {ventures.map((v) => (
                  <li key={v.slug} className="flex items-center justify-between gap-4 py-3">
                    <VentureLogo slug={v.slug} height={v.logoOnDark ? 48 : 30} tile />
                    <a href={v.url} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-brand hover:text-brand-dark">{v.url.replace("https://", "")}</a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
