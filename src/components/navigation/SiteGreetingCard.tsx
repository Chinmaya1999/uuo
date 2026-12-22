"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { FestiveBanner } from "@/app/portal/components/FestiveBanner";

/** Floating, dismissible festival card. Closes itself after 20 seconds and stays closed for the rest of the visit. */
export function SiteGreetingCard({ id, theme, title, body }: { id: string; theme: string; title: string; body: string }) {
  const key = `uuo-greeting-${id}`;
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem(key); } catch { /* storage blocked: still show once */ }
    if (seen) return;
    const show = setTimeout(() => setOpen(true), 600); // after hydration, so the entrance is visible
    const hide = setTimeout(() => { setOpen(false); try { sessionStorage.setItem(key, "1"); } catch { /* ignore */ } }, 20_600);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, [key]);

  function close() {
    setOpen(false);
    try { sessionStorage.setItem(key, "1"); } catch { /* ignore */ }
  }

  if (!open || path.startsWith("/portal")) return null;
  return (
    <div role="region" aria-label="Festival greeting" className="rise fixed left-1/2 top-[4.75rem] z-40 w-[min(94vw,760px)] -translate-x-1/2 lg:top-24">
      <FestiveBanner theme={theme} title={title}>{body}</FestiveBanner>
      <button type="button" onClick={close} aria-label="Close greeting" className="absolute right-3 top-3 z-20 grid size-9 place-items-center rounded-full bg-black/45 text-white backdrop-blur transition hover:bg-black/70">
        <X size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
