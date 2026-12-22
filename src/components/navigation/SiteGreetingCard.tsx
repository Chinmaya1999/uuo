"use client";

import { useEffect, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { FestiveBanner } from "@/app/portal/components/FestiveBanner";

const EVT = "uuo-greeting";
const subscribe = (cb: () => void) => { window.addEventListener(EVT, cb); return () => window.removeEventListener(EVT, cb); };

/** Full-width festival strip directly under the navbar. Closes itself after 25 seconds and stays closed for the rest of the visit. */
export function SiteGreetingCard({ id, theme, title, body }: { id: string; theme: string; title: string; body: string }) {
  const key = `uuo-greeting-${id}`;
  // Server and first paint show the strip (no layout jump); a visitor who already closed it never sees it again this visit.
  const closed = useSyncExternalStore(
    subscribe,
    () => { try { return sessionStorage.getItem(key) !== null; } catch { return false; } },
    () => false,
  );
  const close = () => { try { sessionStorage.setItem(key, "1"); } catch { /* ignore */ } window.dispatchEvent(new Event(EVT)); };

  useEffect(() => {
    const t = setTimeout(() => { try { sessionStorage.setItem(key, "1"); } catch { /* ignore */ } window.dispatchEvent(new Event(EVT)); }, 25_000);
    return () => clearTimeout(t);
  }, [key]);

  if (closed) return null;
  return (
    <div role="region" aria-label="Festival greeting" className="relative z-10">
      <FestiveBanner strip theme={theme} title={title}>{body}</FestiveBanner>
      <button type="button" onClick={close} aria-label="Close greeting" className="absolute right-4 top-4 z-20 grid size-9 place-items-center rounded-full bg-black/45 text-white backdrop-blur transition hover:bg-black/70 sm:right-8">
        <X size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
