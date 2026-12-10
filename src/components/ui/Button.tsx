import Link from "next/link";
import type { ReactNode } from "react";

const styles = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  dark: "bg-navy text-white hover:bg-navy-2",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-mist",
  outlineLight: "border border-white/40 text-white hover:bg-white hover:text-navy",
  white: "bg-white text-navy hover:bg-mist",
};

export function Button({ href, children, variant = "primary", external, className = "" }: { href: string; children: ReactNode; variant?: keyof typeof styles; external?: boolean; className?: string }) {
  const cls = `inline-flex min-h-12 items-center justify-center rounded-md px-6 py-3 text-[15px] font-semibold transition-colors ${styles[variant]} ${className}`;
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>
  ) : (
    <Link href={href} className={cls}>{children}</Link>
  );
}
