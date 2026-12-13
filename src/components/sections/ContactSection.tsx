import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { wrap } from "@/components/ui/Section";
import { ContactForm } from "@/components/sections/ContactForm";
import { site } from "@/data/site";

export function ContactSection({ home = false, defaultType = "" }: { home?: boolean; defaultType?: string }) {
  const { email, phone, address } = site.contact;
  // Empty values are left out: nothing unverified is shown.
  const details = [
    { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
    { icon: Phone, label: "Phone", value: phone, href: `tel:${phone.replace(/\s/g, "")}` },
    { icon: MapPin, label: "Office", value: address },
  ].filter((d) => d.value);

  return (
    <div className={`relative isolate overflow-hidden ${home ? "border-t border-line" : "-mt-16 pt-16 lg:-mt-20 lg:pt-20"}`}>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-72 sm:h-80">
        <Image src="/images/universe/contact.jpg" alt="" fill sizes="(max-width:767px) 300vw, 100vw" className="object-cover object-[35%_100%]" />
        <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-bg to-transparent" />
        <div className="absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-bg/80 to-transparent lg:block" />
      </div>
      <div className={`${wrap} grid items-start gap-10 pb-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16`}>
        <div>
          <PageHero
            bare
            crumbs={home ? undefined : [{ label: "Contact" }]}
            eyebrow="Get in touch"
            title={<>Your next big move <span className="text-orange">starts here.</span></>}
            intro="Let's create something meaningful together."
          />
          {details.length > 0 && (
            <ul className="mt-8 space-y-6 border-t border-line pt-8">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex gap-4">
                  <Icon size={24} className="mt-1 shrink-0 text-orange" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold">{label}</p>
                    {href ? <a href={href} className="text-white/85 hover:text-white">{value}</a> : <p className="text-white/85">{value}</p>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="relative rounded-2xl bg-paper p-6 text-ink shadow-2xl [color-scheme:light] sm:p-8 lg:mt-12">
          <h2 className="mb-5 text-xl font-bold">Send us an enquiry</h2>
          <ContactForm defaultType={defaultType} />
        </div>
      </div>
    </div>
  );
}
