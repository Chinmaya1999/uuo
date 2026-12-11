import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { nav, footerLegal } from "@/data/navigation";
import { ventures } from "@/data/ventures";
import { site } from "@/data/site";

export function Footer() {
  const { email, phone, address } = site.contact;
  const col = "mb-4 text-sm font-semibold text-white";
  const link = "block py-1.5 text-[15px] text-white/70 hover:text-white";
  return (
    <footer className="border-t border-white/15 bg-navy text-white">
      <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="inline-block rounded-md bg-white px-4 py-3"><Logo height={34} /></div>
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/70">
            {site.name} is the parent company of napEazy, BulkBuyers and Adihuman.
          </p>
          {(email || phone || address) && (
            <div className="mt-5 space-y-1 text-[15px] text-white/70">
              {email && <p><a href={`mailto:${email}`} className="hover:text-white">{email}</a></p>}
              {phone && <p><a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-white">{phone}</a></p>}
              {address && <p>{address}</p>}
            </div>
          )}
        </div>
        <div>
          <h2 className={col}>Company</h2>
          {nav.filter((n) => !("children" in n)).map((n) => <Link key={n.href} href={n.href} className={link}>{n.label}</Link>)}
          <Link href="/contact" className={link}>Contact</Link>
        </div>
        <div>
          <h2 className={col}>Our businesses</h2>
          {ventures.map((v) => <Link key={v.slug} href={`/ecosystem/${v.slug}`} className={link}>{v.name}</Link>)}
        </div>
        <div>
          <h2 className={col}>Visit websites</h2>
          {ventures.map((v) => (
            <a key={v.slug} href={v.url} target="_blank" rel="noopener noreferrer" className={link}>{v.url.replace("https://", "")}</a>
          ))}
          {site.socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className={link}>{s.label}</a>)}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-3 px-5 py-5 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {site.founded}–{new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex gap-5">{footerLegal.map((l) => <Link key={l.href} href={l.href} className="hover:text-white">{l.label}</Link>)}</div>
        </div>
      </div>
    </footer>
  );
}
