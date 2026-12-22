"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Public-site header/footer. The private team portal (/portal) brings its own layout, so it renders bare. */
export function SiteChrome({ header, greeting, footer, children }: { header: ReactNode; greeting?: ReactNode; footer: ReactNode; children: ReactNode }) {
  if (usePathname().startsWith("/portal")) return <>{children}</>;
  return (
    <>
      {header}
      <main id="main" className="pt-16 lg:pt-20">{children}</main>
      {footer}
      {greeting}
    </>
  );
}
