"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, CalendarCheck, CalendarDays, FileText, Megaphone, Settings, UserRound, Wallet, ScrollText, Briefcase, Newspaper, type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  dashboard: LayoutDashboard, users: Users, leave: CalendarCheck, calendar: CalendarDays, docs: FileText, news: Megaphone,
  settings: Settings, user: UserRound, pay: Wallet, log: ScrollText, jobs: Briefcase, articles: Newspaper,
};
export interface NavItem { href: string; label: string; icon: keyof typeof icons; exact?: boolean }

export function Nav({ items }: { items: NavItem[] }) {
  const path = usePathname();
  return (
    <nav aria-label="Portal" className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
      {items.map((i) => {
        const Icon = icons[i.icon];
        const active = i.exact ? path === i.href : path === i.href || path.startsWith(`${i.href}/`);
        return (
          <Link
            key={i.href}
            href={i.href}
            aria-current={active ? "page" : undefined}
            className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition ${active ? "bg-white/12 text-white" : "text-muted hover:bg-white/8 hover:text-white"}`}
          >
            <Icon size={17} aria-hidden="true" className={active ? "text-teal" : ""} />
            {i.label}
          </Link>
        );
      })}
    </nav>
  );
}
