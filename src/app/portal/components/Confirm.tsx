"use client";

import type { ReactNode } from "react";

/** Submit button for a plain `<form action={serverAction}>` that asks for confirmation first. */
export function ConfirmButton({ message, className, children }: { message: string; className?: string; children: ReactNode }) {
  return (
    <button type="submit" className={className} onClick={(e) => { if (!window.confirm(message)) e.preventDefault(); }}>
      {children}
    </button>
  );
}

export function PrintButton({ className }: { className?: string }) {
  return <button type="button" className={className} onClick={() => window.print()}>Print / Save as PDF</button>;
}
