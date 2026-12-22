import { monthLabel } from "@/lib/portal/dates";
import type { DocKind, PortalDoc } from "@/lib/portal/types";

export const DOC_LABEL: Record<DocKind, string> = {
  "salary-slip": "Salary slip",
  "offer-letter": "Offer letter",
  "experience-letter": "Experience letter",
  "relieving-letter": "Relieving letter",
};

export const docTitle = (d: PortalDoc): string => (d.kind === "salary-slip" ? `Salary slip — ${monthLabel(d.data.month)}` : DOC_LABEL[d.kind]);
