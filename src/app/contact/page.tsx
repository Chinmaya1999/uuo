import { ContactSection } from "@/components/sections/ContactSection";
import { pageMeta } from "@/lib/seo";
import { inquiryTypes } from "@/lib/contact-schema";

export const metadata = pageMeta("Contact UUO Innovation", "Contact UUO Innovation Private Limited for partnerships, products, technology, global sourcing and corporate gifting enquiries.", "/contact");

export default async function Contact({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  return <ContactSection defaultType={inquiryTypes.find((t) => t === type) ?? ""} />;
}
