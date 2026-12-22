"use client";

import { useRef, useState, useTransition, type ReactNode } from "react";
import type { ActionState } from "@/lib/portal/types";
import { btnPrimary } from "./ui";

/**
 * Form that runs a server action without a full reload and keeps what the user typed when validation fails.
 * Fields are only cleared on success when `resetOnSuccess` is set.
 */
export function ActionForm({
  action, children, submit = "Save", resetOnSuccess = false, className = "", submitClass = btnPrimary, footer,
}: {
  action: (fd: FormData) => Promise<ActionState>;
  children: ReactNode;
  submit?: string;
  resetOnSuccess?: boolean;
  className?: string;
  submitClass?: string;
  footer?: ReactNode;
}) {
  const [state, setState] = useState<ActionState>({});
  const [pending, start] = useTransition();
  const ref = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={ref}
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        const form = ref.current;
        if (!form) return;
        const fd = new FormData(form);
        setState({});
        start(async () => {
          let r: ActionState;
          try {
            r = await action(fd);
          } catch {
            r = { error: "This page is out of date or the connection dropped. Reload the page (Cmd/Ctrl + Shift + R) and try again." };
          }
          setState(r ?? {});
          if (r?.ok && resetOnSuccess) form.reset();
        });
      }}
    >
      {children}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending} className={submitClass}>{pending ? "Please wait…" : submit}</button>
        {footer}
      </div>
      <div aria-live="polite" className="mt-3 empty:hidden">
        {state.error && <p role="alert" className="rounded-lg border border-red/50 bg-red/10 px-3 py-2 text-sm text-red">{state.error}</p>}
        {state.ok && <p className="rounded-lg border border-teal/50 bg-teal/10 px-3 py-2 text-sm text-teal">{state.ok}</p>}
        {state.secret && (
          <pre className="mt-2 select-all whitespace-pre-wrap rounded-lg border border-orange/50 bg-orange/10 px-3 py-2 text-sm text-white">{state.secret}</pre>
        )}
        {state.secret && <p className="mt-1 text-xs text-muted">Shown only once — copy it now. It is not stored anywhere readable.</p>}
      </div>
    </form>
  );
}
