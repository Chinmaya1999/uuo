"use client";

import { useEffect, useRef, useState } from "react";
import { addDays, today } from "@/lib/portal/dates";
import { FESTIVE_THEMES } from "@/lib/portal/festive";
import type { ActionState } from "@/lib/portal/types";
import { ActionForm } from "./ActionForm";
import { FestiveBanner } from "./FestiveBanner";
import { Field, inputCls } from "./ui";

export function AnnouncementForm({ action }: { action: (fd: FormData) => Promise<ActionState> }) {
  const [theme, setTheme] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [onSite, setOnSite] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => { // keep the preview in step when the form is cleared after posting
    const f = wrap.current?.closest("form");
    const reset = () => { setTheme(""); setTitle(""); setBody(""); setOnSite(false); };
    f?.addEventListener("reset", reset);
    return () => f?.removeEventListener("reset", reset);
  }, []);
  return (
    <ActionForm action={action} submit="Post" resetOnSuccess className="space-y-4">
      <div ref={wrap} className="space-y-4">
        <Field label="Title"><input name="title" required maxLength={100} value={title} onChange={(e) => setTitle(e.target.value)} className={inputCls} /></Field>
        <Field label="Message"><textarea name="body" required rows={5} maxLength={2000} value={body} onChange={(e) => setBody(e.target.value)} className={inputCls} /></Field>
        <fieldset>
          <legend className="mb-1.5 block text-[13px] font-medium text-muted">Festival animation</legend>
          <div className="flex flex-wrap gap-2">
            {[{ key: "", label: "None" }, ...FESTIVE_THEMES].map((t) => (
              <label key={t.key} className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-sm transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-teal ${theme === t.key ? "border-teal bg-teal/15 text-white" : "border-white/25 text-muted hover:text-white"}`}>
                <input type="radio" name="theme" value={t.key} checked={theme === t.key} onChange={() => { setTheme(t.key); if (t.key) setOnSite(true); }} className="sr-only" />
                {t.label}
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">{FESTIVE_THEMES.find((t) => t.key === theme)?.hint ?? "A plain notice, no animation."}</p>
        </fieldset>
        {theme && (
          <div className="rounded-xl border border-white/15 p-3">
            <label className="flex cursor-pointer items-start gap-2.5 text-sm">
              <input type="checkbox" name="onSite" checked={onSite} onChange={(e) => setOnSite(e.target.checked)} className="mt-1 size-4 accent-[var(--color-teal)]" />
              <span><b>Also show on the public website</b><br /><span className="text-xs text-muted">Visitors see the animation (snow, fireworks, confetti…) across the whole website plus a small greeting card, until the date you choose. Don’t tick it for internal-only notices.</span></span>
            </label>
            {onSite && <div className="mt-3"><Field label="Show on the website until"><input type="date" name="siteUntil" required min={today()} defaultValue={addDays(today(), 7)} className={inputCls} /></Field></div>}
          </div>
        )}
        {theme && (
          <div><p className="mb-1.5 text-[13px] font-medium text-muted">Preview — how employees will see it</p>
            <FestiveBanner key={theme} theme={theme} title={title || "Your announcement title"}>{body || "Your message appears here."}</FestiveBanner>
          </div>
        )}
      </div>
    </ActionForm>
  );
}
