"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ToolCard, type ToolCardData } from "./tool-card";

export interface DirectoryTool extends ToolCardData {
  group: string;
  category?: string;
  keywords: string[];
  addedAt?: string;
  popular?: boolean;
}

function normalized(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function ToolsDirectory({ tools, showCategoryFilter = true }: { tools: DirectoryTool[]; showCategoryFilter?: boolean }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const categories = useMemo(() => Array.from(new Set(tools.map((tool) => tool.category || tool.group))).sort((a, b) => a.localeCompare(b)), [tools]);
  const filtered = useMemo(() => {
    const normalizedQuery = normalized(query);
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
    return tools
      .filter((tool) => {
        const toolCategory = tool.category || tool.group;
        if (category !== "all" && toolCategory !== category) return false;
        if (tokens.length === 0) return true;
        const haystack = normalized(`${tool.title} ${tool.description} ${tool.group} ${toolCategory} ${tool.keywords.join(" ")}`);
        return tokens.every((token) => haystack.includes(token));
      })
      .sort((a, b) => {
        const score = (tool: DirectoryTool) => {
          if (!normalizedQuery) return tool.popular ? -1 : 0;
          const title = normalized(tool.title);
          let value = 0;
          if (title === normalizedQuery) value -= 100;
          if (title.startsWith(normalizedQuery)) value -= 30;
          for (const token of tokens) {
            if (title.includes(token)) value -= 10;
            if (tool.keywords.some((keyword) => normalized(keyword) === token)) value -= 5;
          }
          return value;
        };
        return score(a) - score(b) || a.title.localeCompare(b.title);
      });
  }, [category, query, tools]);
  const hasFilters = query.trim().length > 0 || category !== "all";

  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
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
              placeholder="Try “solar”, “EV”, “mortgage”, “concrete” or “ROAS”"
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="search"
              className="h-12 w-full rounded-xl border border-line-strong bg-white pl-10 pr-4 text-sm shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15"
            />
          </div>
          <p className="mt-2 text-xs text-subtle">Search and filters run in your browser and never create indexable filter URLs.</p>
        </div>
        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line-strong bg-white px-3 text-sm font-semibold text-muted transition hover:bg-ink-800 hover:text-fg lg:justify-self-end"
          >
            <X aria-hidden className="size-4" /> Clear filters
          </button>
        )}
      </div>

      {showCategoryFilter && categories.length > 1 && (
        <div aria-label="Tool category filters" className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={category === "all"}
            onClick={() => setCategory("all")}
            className={`inline-flex min-h-10 items-center rounded-full border px-3.5 py-2 text-sm font-semibold transition ${category === "all" ? "border-accent bg-accent text-white" : "border-line-strong bg-white text-muted hover:border-accent/40 hover:text-fg"}`}
          >
            All tools
          </button>
          {categories.map((item) => {
            const count = tools.filter((tool) => (tool.category || tool.group) === item).length;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`inline-flex min-h-10 items-center rounded-full border px-3.5 py-2 text-sm font-semibold transition ${category === item ? "border-accent bg-accent text-white" : "border-line-strong bg-white text-muted hover:border-accent/40 hover:text-fg"}`}
              >
                {item} <span className={category === item ? "text-white/80" : "text-subtle"}>({count})</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-5 flex items-center justify-between gap-4 text-sm text-muted" aria-live="polite">
        <p>
          Showing <strong className="font-semibold text-fg">{filtered.length}</strong> of {tools.length} tools
        </p>
        {category !== "all" && <p className="hidden sm:block">Category: {category}</p>}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-line-strong bg-ink-800/60 p-8 text-center">
          <h2 className="font-display text-xl font-bold">No tools found</h2>
          <p className="mt-2 text-sm text-muted">Try a broader term such as “profit”, “tax”, “cost” or “rate”, or clear the selected category.</p>
        </div>
      ) : (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tool) => (
            <ToolCard key={tool.href} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
