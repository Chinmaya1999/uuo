import Link from "next/link";

export function CareersTabs({ active }: { active: "applications" | "openings" }) {
  const cls = (on: boolean) => `rounded-full px-4 py-1.5 text-sm font-medium ${on ? "bg-white text-ink" : "border border-white/25 text-muted hover:text-white"}`;
  return (
    <div className="mb-6 flex gap-2">
      <Link href="/portal/admin/careers" className={cls(active === "applications")}>Applications</Link>
      <Link href="/portal/admin/careers/openings" className={cls(active === "openings")}>Job openings</Link>
    </div>
  );
}
