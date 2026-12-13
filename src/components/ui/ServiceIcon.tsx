import { BarChart3, Box, Cloud, Code2, Layers, PenTool } from "lucide-react";
import { accentText } from "@/data/accents";
import type { Service } from "@/types";

const icons: Record<Service["icon"], typeof Code2> = { code: Code2, cloud: Cloud, layers: Layers, box: Box, pen: PenTool, chart: BarChart3 };

export function ServiceIcon({ service, size = 30 }: { service: Service; size?: number }) {
  const Icon = icons[service.icon];
  return <Icon size={size} strokeWidth={1.5} className={accentText[service.accent]} aria-hidden="true" />;
}
