"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { nav } from "@/data/navigation";
import { ventures } from "@/data/ventures";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setOpen(false); setSub(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[72px]">
        <Logo height={34} priority />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) =>
            "children" in item ? (
              <div key={item.href} className="group relative">
                <Link href={item.href} className={`inline-flex items-center gap-1 rounded px-3 py-2 text-[15px] font-medium hover:text-brand ${active(item.href) ? "text-brand" : "text-ink"}`}>
                  {item.label} <ChevronDown size={15} aria-hidden="true" />
                </Link>
                <div className="invisible absolute left-0 top-full w-72 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="rounded-lg border border-line bg-white p-2 shadow-lg">
                    {ventures.map((v) => (
                      <li key={v.slug}>
                        <Link href={`/ecosystem/${v.slug}`} className="block rounded px-3 py-2.5 hover:bg-mist">
                          <span className="block text-[15px] font-semibold">{v.name}</span>
                          <span className="block text-sm text-muted">{v.tagline}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className={`rounded px-3 py-2 text-[15px] font-medium hover:text-brand ${active(item.href) ? "text-brand" : "text-ink"}`}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Button href="/contact" className="hidden !min-h-10 !px-5 lg:inline-flex">Contact us</Button>
          <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)} className="inline-flex size-11 items-center justify-center rounded-md border border-line lg:hidden">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-white lg:hidden">
          <nav aria-label="Mobile" className="px-5 py-4">
            <ul className="divide-y divide-line">
              {nav.map((item) =>
                "children" in item ? (
                  <li key={item.href}>
                    <button type="button" aria-expanded={sub} onClick={() => setSub((s) => !s)} className="flex min-h-14 w-full items-center justify-between text-left text-lg font-semibold">
                      {item.label} <ChevronDown size={20} className={sub ? "rotate-180" : ""} aria-hidden="true" />
                    </button>
                    {sub && (
                      <ul className="mb-3 space-y-1 border-l-2 border-line pl-4">
                        <li><Link href="/ecosystem" className="block py-2.5 text-muted">All businesses</Link></li>
                        {ventures.map((v) => <li key={v.slug}><Link href={`/ecosystem/${v.slug}`} className="block py-2.5 font-medium">{v.name}</Link></li>)}
                      </ul>
                    )}
                  </li>
                ) : (
                  <li key={item.href}><Link href={item.href} className="flex min-h-14 items-center text-lg font-semibold">{item.label}</Link></li>
                ),
              )}
            </ul>
            <Button href="/contact" className="mt-6 w-full">Contact us</Button>
          </nav>
        </div>
      )}
    </header>
  );
}
