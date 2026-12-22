"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { themeByKey } from "@/lib/portal/festive";
import { createScene } from "./festiveScenes";

/** Announcement card with an animated festival scene behind the text. Respects reduced-motion and pauses off-screen. */
export function FestiveBanner({ theme, title, children, meta, strip = false }: { theme: string; title: string; children?: ReactNode; meta?: ReactNode; strip?: boolean }) {
  const t = themeByKey(theme);
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = box.current, cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let draw: ReturnType<typeof createScene> = null, w = 0, h = 0, raf = 0, last = 0, clock = 0, visible = true;

    const setup = () => {
      const r = el.getBoundingClientRect();
      w = Math.max(200, Math.round(r.width)); h = Math.max(120, Math.round(r.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      draw = createScene(theme, w, h);
      if (draw && reduce) { for (let i = 0; i < 110; i++) { clock += 1 / 30; draw(ctx, 1 / 30, clock); } } // still frame
    };
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!draw || !visible || document.hidden) { last = now; return; }
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; clock += dt;
      ctx.globalCompositeOperation = "source-over";
      draw(ctx, dt, clock);
    };
    setup();
    const ro = new ResizeObserver(() => setup());
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    if (!reduce) raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [theme]);

  if (!t) return null;
  return (
    <div ref={box} className={`relative isolate overflow-hidden text-white ${strip ? "min-h-[170px] border-b border-white/15" : "min-h-[190px] rounded-2xl border border-white/20 shadow-lg"} ${t.padBottom ? "pb-16" : ""}`} style={{ background: t.bg }}>
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0 h-full w-full" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />
      <div className={`relative z-10 [text-shadow:0_1px_8px_rgba(0,0,0,.55)] ${strip ? "max-w-2xl px-5 py-6 sm:px-8 lg:px-12 2xl:px-20" : "max-w-xl p-6 sm:p-7"}`}>
        <p className="festive-shine text-sm font-bold uppercase tracking-[0.18em]">{t.greeting}</p>
        <h3 className={`mt-1.5 font-bold leading-tight ${strip ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"}`}>{title}</h3>
        {children && <div className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-white/90">{children}</div>}
        {meta && <p className="mt-3 text-xs text-white/60">{meta}</p>}
      </div>
    </div>
  );
}
