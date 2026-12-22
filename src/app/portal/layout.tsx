import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Team portal", template: "%s — UUO Team portal" },
  robots: { index: false, follow: false },
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-svh bg-bg text-fg print:bg-white">{children}</div>;
}
