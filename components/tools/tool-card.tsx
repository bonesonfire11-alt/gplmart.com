import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ToolIcon } from "./tool-icon";
import type { ToolIcon as ToolIconName } from "@/lib/tools/types";

export interface ToolCardData {
  title: string;
  href: string;
  description: string;
  icon: ToolIconName;
  eyebrow?: string;
}

export function ToolCard({ tool, compact = false }: { tool: ToolCardData; compact?: boolean }) {
  return (
    <Link
      href={tool.href}
      className="group flex h-full flex-col rounded-xl border border-line bg-white p-5 shadow-[0_1px_2px_rgb(16_24_40/0.04)] transition hover:border-accent/50 hover:shadow-[0_12px_32px_-18px_rgb(26_115_232/0.35)]"
    >
      <div className="flex items-start gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-accent/20 bg-accent/5 text-accent">
          <ToolIcon icon={tool.icon} className="size-5" />
        </span>
        <div className="min-w-0">
          {tool.eyebrow && <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">{tool.eyebrow}</p>}
          <h3 className={`${compact ? "text-lg" : "text-xl"} mt-0.5 font-display font-bold leading-snug tracking-tight transition group-hover:text-accent`}>
            {tool.title}
          </h3>
        </div>
      </div>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{tool.description}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
        Open tool <ArrowRight aria-hidden className="size-4 transition group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
