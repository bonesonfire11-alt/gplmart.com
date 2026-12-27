import {
  BarChart3,
  Calculator,
  CalendarDays,
  Car,
  CircleDollarSign,
  HardHat,
  HeartPulse,
  Megaphone,
  Percent,
  PieChart,
  ReceiptText,
  Ruler,
  Scale,
  ShoppingCart,
  Sigma,
  Target,
  TrendingUp,
  Wrench,
} from "lucide-react";
import type { ComponentProps } from "react";
import type { ToolIcon as ToolIconName } from "@/lib/tools/types";

const icons = {
  calculator: Calculator,
  percent: Percent,
  "trending-up": TrendingUp,
  scale: Scale,
  target: Target,
  "pie-chart": PieChart,
  "bar-chart": BarChart3,
  dollar: CircleDollarSign,
  receipt: ReceiptText,
  "shopping-cart": ShoppingCart,
  megaphone: Megaphone,
  sigma: Sigma,
  "hard-hat": HardHat,
  "heart-pulse": HeartPulse,
  car: Car,
  calendar: CalendarDays,
  ruler: Ruler,
  wrench: Wrench,
} satisfies Record<ToolIconName, typeof Calculator>;

export function ToolIcon({ icon, ...props }: { icon: ToolIconName } & ComponentProps<typeof Calculator>) {
  const Icon = icons[icon] ?? Calculator;
  return <Icon aria-hidden {...props} />;
}
