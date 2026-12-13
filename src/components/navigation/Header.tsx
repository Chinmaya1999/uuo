"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { nav } from "@/data/navigation";
import { accentBg, accentFor, accentText } from "@/data/accents";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const accent = accentFor(pathname);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  // A link to the page you are already on does not move by itself: take the visitor back to the top.
  const toTop = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")?.getAttribute("href") !== pathname) return;
    setOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <header onClick={toTop} className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${scrolled || open ? "border-white/10 bg-bg/80 backdrop-blur-md" : "border-transparent bg-transparent"}`}>
        <div className="flex h-16 w-full items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-12 2xl:px-20">
          <Logo height={30} priority />

          <div className="flex items-center gap-3 lg:gap-6">
            <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} aria-current={active(item.href) ? "page" : undefined} className={`group relative px-3 py-2 text-sm font-medium transition-colors ${active(item.href) ? accentText[accent] : "text-white/90 hover:text-white"}`}>
                  {item.label}
                  {active(item.href)
                    ? <motion.span layoutId="nav-indicator" aria-hidden="true" className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded ${accentBg[accent]}`} />
                    : <span aria-hidden="true" className="absolute inset-x-3 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded bg-white/50 transition-transform group-hover:scale-x-100" />}
                </Link>
              ))}
            </nav>
            <Button href="/contact" variant={accent} arrow className="hidden !min-h-10 !px-5 !py-2 lg:inline-flex">Contact</Button>
            <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)} className="inline-flex size-11 items-center justify-center rounded-md border border-line lg:hidden">
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Outside <header>: its backdrop blur would otherwise trap this fixed drawer. */}
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-nav" onClick={toTop} initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: 0.28 }} className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-bg lg:hidden">
            <nav aria-label="Mobile" className="px-5 py-4">
              <ul className="divide-y divide-line">
                {nav.map((item) => (
                  <li key={item.href}><Link href={item.href} onClick={() => setOpen(false)} className={`flex min-h-14 items-center text-lg font-semibold ${active(item.href) ? accentText[accent] : ""}`}>{item.label}</Link></li>
                ))}
              </ul>
              <Button href="/contact" variant={accent} arrow className="mt-6 w-full">Contact</Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
