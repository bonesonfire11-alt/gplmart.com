"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, X } from "lucide-react";

interface Hit {
  slug: string;
  title: string;
  topic: string;
  type: string;
  readMin: number;
}

/** Debounced live search over the article catalog, presented below the header so it never squeezes mobile navigation. */
export function SearchBox() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [loading, setLoading] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onQueryChange = (value: string) => {
    setQ(value);
    if (timerRef.current) clearTimeout(timerRef.current);
    if (value.trim().length < 2) {
      setHits([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    timerRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(value.trim())}`);
        const data = await res.json();
        setHits(data.results ?? []);
      } catch {
        setHits([]);
      } finally {
        setLoading(false);
      }
    }, 250);
  };

  const go = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim().length < 2) return;
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  const close = () => {
    setOpen(false);
    setQ("");
    setHits([]);
  };

  return (
    <div ref={boxRef}>
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? "Close search" : "Search articles"}
        aria-expanded={open}
        aria-controls="site-search-panel"
        onClick={() => (open ? close() : setOpen(true))}
        className="flex size-10 items-center justify-center rounded-lg text-muted transition hover:bg-ink-800 hover:text-accent"
      >
        {open ? <X aria-hidden className="size-5" /> : <Search aria-hidden className="size-4.5" />}
      </button>

      {open && (
        <div
          id="site-search-panel"
          className="absolute inset-x-0 top-full z-50 border-b border-line bg-white shadow-2xl"
        >
          <div className="px-4 py-3 sm:px-6 lg:px-8">
            <form id="site-search-form" onSubmit={go} className="flex items-center gap-2">
              <label htmlFor="site-search-input" className="sr-only">
                Search articles
              </label>
              <div className="relative min-w-0 flex-1">
                <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle" />
                <input
                  ref={inputRef}
                  id="site-search-input"
                  value={q}
                  onChange={(e) => onQueryChange(e.target.value)}
                  placeholder="Search articles..."
                  autoComplete="off"
                  className="h-11 w-full rounded-xl border border-line-strong bg-white pl-10 pr-3 text-base text-fg placeholder:text-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 sm:text-sm"
                />
              </div>
              <button
                type="submit"
                className="h-11 shrink-0 rounded-xl bg-accent px-4 text-sm font-bold text-white transition hover:bg-accent-strong"
              >
                Search
              </button>
            </form>

            {q.trim().length >= 2 && (
              <div className="mt-3 overflow-hidden rounded-xl border border-line bg-white">
                {loading && hits.length === 0 ? (
                  <p className="px-4 py-3 text-sm text-muted">Searching...</p>
                ) : hits.length === 0 ? (
                  <p className="px-4 py-3 text-sm text-muted">No articles found - try different words.</p>
                ) : (
                  <ul className="max-h-[min(24rem,60dvh)] overflow-y-auto">
                    {hits.slice(0, 7).map((h) => (
                      <li key={h.slug}>
                        <Link
                          href={`/blog/${h.slug}`}
                          onClick={() => setOpen(false)}
                          className="block border-b border-line/60 px-4 py-3 transition hover:bg-ink-800/5"
                        >
                          <p className="text-[0.7rem] font-bold uppercase tracking-wider text-accent">
                            {h.topic} &middot; {h.type}
                          </p>
                          <p className="mt-0.5 text-sm font-semibold leading-snug text-fg line-clamp-2">{h.title}</p>
                        </Link>
                      </li>
                    ))}
                    <li>
                      <button
                        type="submit"
                        form="site-search-form"
                        className="block min-h-11 w-full px-4 py-2.5 text-left text-xs font-bold uppercase tracking-wider text-accent transition hover:bg-ink-800/5"
                      >
                        See all results &rarr;
                      </button>
                    </li>
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
