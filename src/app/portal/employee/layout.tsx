import { requireEmployee } from "@/lib/portal/auth";
import { Shell } from "../components/Shell";
import type { NavItem } from "../components/Nav";

const full: NavItem[] = [
  { href: "/portal/employee", label: "Dashboard", icon: "dashboard", exact: true },
  { href: "/portal/employee/leave", label: "My leave", icon: "leave" },
  { href: "/portal/employee/calendar", label: "Holiday calendar", icon: "calendar" },
  { href: "/portal/employee/documents", label: "My documents", icon: "docs" },
  { href: "/portal/employee/profile", label: "My profile", icon: "user" },
];

export default async function EmployeeLayout({ children }: { children: React.ReactNode }) {
  const user = await requireEmployee({ allowExited: true });
  const items = user.status === "exited" ? full.filter((i) => i.icon === "docs" || i.icon === "user") : full;
  return <Shell user={user} items={items} area="Employee">{children}</Shell>;
}
