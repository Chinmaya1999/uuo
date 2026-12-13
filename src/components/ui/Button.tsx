import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { accentFill } from "@/data/accents";

const styles = {
  ...accentFill,
  outline: "border border-white/45 text-white hover:bg-white hover:text-ink",
};

export function Button({ href, children, variant = "red", external, arrow, className = "" }: { href: string; children: ReactNode; variant?: keyof typeof styles; external?: boolean; arrow?: boolean; className?: string }) {
  const cls = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-[15px] font-semibold transition ${styles[variant]} ${className}`;
  const body = <>{children}{arrow && <ArrowRight size={17} aria-hidden="true" />}</>;
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a>
  ) : (
    <Link href={href} className={cls}>{body}</Link>
  );
}
