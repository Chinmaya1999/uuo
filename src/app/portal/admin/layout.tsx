import { requireAdmin } from "@/lib/portal/auth";
import { Shell } from "../components/Shell";
import type { NavItem } from "../components/Nav";

const items: NavItem[] = [
  { href: "/portal/admin", label: "Overview", icon: "dashboard", exact: true },
  { href: "/portal/admin/employees", label: "Employees", icon: "users" },
  { href: "/portal/admin/leave", label: "Leave requests", icon: "leave" },
  { href: "/portal/admin/holidays", label: "Holiday calendar", icon: "calendar" },
  { href: "/portal/admin/documents", label: "Payroll & letters", icon: "docs" },
  { href: "/portal/admin/careers", label: "Careers", icon: "jobs" },
  { href: "/portal/admin/insights", label: "Insights", icon: "articles" },
  { href: "/portal/admin/announcements", label: "Announcements", icon: "news" },
  { href: "/portal/admin/activity", label: "Activity log", icon: "log" },
  { href: "/portal/admin/settings", label: "Settings", icon: "settings" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin();
  return <Shell user={user} items={items} area="Administration">{children}</Shell>;
}
