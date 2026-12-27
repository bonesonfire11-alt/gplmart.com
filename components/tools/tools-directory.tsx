"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ToolCard, type ToolCardData } from "./tool-card";

export interface DirectoryTool extends ToolCardData {
  group: string;
  keywords: string[];
}

export function ToolsDirectory({ tools }: { tools: DirectoryTool[] }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return tools;
    return tools.filter((tool) => `${tool.title} ${tool.description} ${tool.group} ${tool.keywords.join(" ")}`.toLowerCase().includes(needle));
  }, [query, tools]);

  return (
    <div>
      <div className="max-w-xl">
        <label htmlFor="tools-search" className="text-sm font-semibold text-fg">
          Search free tools
        </label>
        <div className="relative mt-2">
          <Search aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-subtle" />
          <input
            id="tools-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try “margin”, “ROAS” or “subscription”"
            className="h-12 w-full rounded-xl border border-line-strong bg-white pl-10 pr-4 text-sm shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15"
          />
        </div>
        <p className="mt-2 text-xs text-subtle">Search runs in your browser and never creates indexable filter URLs.</p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-line-strong bg-ink-800/60 p-8 text-center">
          <h2 className="font-display text-xl font-bold">No tools found</h2>
          <p className="mt-2 text-sm text-muted">Try a broader term such as “profit”, “percentage” or “cost”.</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tool) => (
            <ToolCard key={tool.href} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
