import Image from "next/image";
import Link from "next/link";
import { LogOut } from "lucide-react";
import type { User } from "@/lib/portal/types";
import { logout } from "../actions/auth";
import { Nav, type NavItem } from "./Nav";

export function Shell({ user, items, children, area }: { user: User; items: NavItem[]; children: React.ReactNode; area: string }) {
  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="border-b border-white/15 bg-surface p-3 lg:sticky lg:top-0 lg:h-svh lg:border-b-0 lg:border-r lg:p-4">
        <div className="flex items-center justify-between gap-3 lg:block">
          <Link href="/portal" aria-label="UUO team portal home" className="flex items-center gap-2 px-1 py-1">
            <Image src="/logos/uuo-logo-480.png" unoptimized alt="UUO Innovation" width={84} height={28} style={{ width: 84, height: "auto" }} />
          </Link>
          <p className="hidden px-1 pb-4 pt-1 text-xs uppercase tracking-wider text-muted lg:block">{area}</p>
          <form action={logout} className="lg:hidden">
            <button className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-muted hover:text-white" aria-label="Sign out"><LogOut size={16} /> Sign out</button>
          </form>
        </div>
        <div className="mt-2 lg:mt-0"><Nav items={items} /></div>
        <div className="mt-auto hidden border-t border-white/15 pt-4 lg:absolute lg:bottom-4 lg:left-4 lg:right-4 lg:block">
          <p className="truncate text-sm font-semibold">{user.name}</p>
          <p className="truncate text-xs text-muted">{user.designation || user.email}</p>
          <form action={logout} className="mt-3">
            <button className="inline-flex items-center gap-2 text-sm text-muted hover:text-white"><LogOut size={16} aria-hidden="true" /> Sign out</button>
          </form>
        </div>
      </aside>
      <main id="main" className="min-w-0 p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}
