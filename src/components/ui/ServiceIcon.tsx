import {
  Bot,
  CalendarCheck,
  Database,
  Globe,
  Layers,
  Star,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { ServiceIconKey } from "@/types";

const iconMap = {
  database: Database,
  workflow: Workflow,
  globe: Globe,
  trendingUp: TrendingUp,
  calendar: CalendarCheck,
  bot: Bot,
  star: Star,
  layers: Layers,
} as const;

interface ServiceIconProps {
  icon: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ icon, className = "h-5 w-5" }: ServiceIconProps) {
  const IconComponent = iconMap[icon];
  return <IconComponent className={className} aria-hidden="true" />;
}
