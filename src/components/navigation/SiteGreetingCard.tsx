"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play, X } from "lucide-react";
import { createScene } from "@/app/portal/components/festiveScenes";
import { themeByKey } from "@/lib/portal/festive";

const EVT = "uuo-greeting";
const subscribe = (cb: () => void) => { window.addEventListener(EVT, cb); return () => window.removeEventListener(EVT, cb); };

/**
 * Festival greeting for the whole website: the scene (snow, fireworks, confetti…) floats over every page and a small
 * greeting card sits under the navbar. The card can be closed; the effect has a pause button and never blocks clicks.
 */
export function SiteGreetingCard({ id, theme, title, body }: { id: string; theme: string; title: string; body: string }) {
  const t = themeByKey(theme);
  const key = `uuo-greeting-${id}`;
  const closed = useSyncExternalStore(subscribe, () => { try { return sessionStorage.getItem(key) !== null; } catch { return false; } }, () => false);
  const close = () => { try { sessionStorage.setItem(key, "1"); } catch { /* ignore */ } window.dispatchEvent(new Event(EVT)); };
  const [paused, setPaused] = useState(false);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => { // the card hides itself after a while; the effect keeps going
    const tm = setTimeout(close, 25_000);
    return () => clearTimeout(tm);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    const c = cv.current, ctx = c?.getContext("2d");
    if (!c || !ctx || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let draw: ReturnType<typeof createScene> = null, w = 0, h = 0, raf = 0, last = 0, clock = 0;
    const setup = () => {
      w = window.innerWidth; h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw = createScene(theme, w, h, true);
    };
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!draw || document.hidden) { last = now; return; }
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; clock += dt;
      ctx.globalCompositeOperation = "source-over";
      draw(ctx, dt, clock);
    };
    setup();
    window.addEventListener("resize", setup);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", setup); ctx.clearRect(0, 0, c.width, c.height); };
  }, [theme, paused]);

  if (!t) return null;
  return (
    <>
      <canvas ref={cv} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 h-full w-full" />
      {!closed && (
        <div role="region" aria-label="Festival greeting" className="rise pointer-events-none fixed inset-x-0 top-[4.75rem] z-40 flex justify-center px-4 lg:top-24">
          <div className="pointer-events-auto relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/25 px-6 py-5 text-center text-white shadow-2xl backdrop-blur-sm" style={{ background: t.bg }}>
            <p className="festive-shine text-3xl font-extrabold tracking-wide sm:text-4xl">{t.greeting}</p>
            <h3 className="mt-2 text-lg font-bold leading-snug [text-shadow:0_1px_6px_rgba(0,0,0,.5)]">{title}</h3>
            {body && <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-white/90">{body}</p>}
            <button type="button" onClick={close} aria-label="Close greeting" className="absolute right-2.5 top-2.5 grid size-8 place-items-center rounded-full bg-black/35 transition hover:bg-black/60">
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
      <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused} aria-label={paused ? "Play festival animation" : "Pause festival animation"}
        className="fixed bottom-4 left-4 z-40 grid size-10 place-items-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur transition hover:bg-black/75">
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </>
  );
}
