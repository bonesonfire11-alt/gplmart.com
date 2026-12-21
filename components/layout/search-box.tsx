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

/** Debounced live search over the article catalog, with a dropdown of hits. */
export function SearchBox() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [loading, setLoading] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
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

  return (
    <div ref={boxRef} className="relative">
      {!open ? (
        <button
          type="button"
          aria-label="Search articles"
          onClick={() => setOpen(true)}
          className="flex size-9 items-center justify-center rounded-lg text-muted transition hover:bg-ink-800 hover:text-accent"
        >
          <Search aria-hidden className="size-4.5" />
        </button>
      ) : (
        <form onSubmit={go} className="flex items-center gap-1">
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search articles..."
            className="w-40 rounded-lg border border-line bg-white px-3 py-1.5 text-sm text-ink-950 placeholder:text-subtle focus:border-accent focus:outline-none sm:w-52"
          />
          <button
            type="button"
            aria-label="Close search"
            onClick={() => {
              setOpen(false);
              setQ("");
              setHits([]);
            }}
            className="flex size-8 items-center justify-center rounded-lg text-muted transition hover:text-accent"
          >
            <X aria-hidden className="size-4" />
          </button>
        </form>
      )}

      {open && q.trim().length >= 2 && (
        <div className="absolute right-0 top-full z-50 mt-2 w-80 overflow-hidden rounded-xl border border-line bg-white shadow-card sm:w-96">
          {loading && hits.length === 0 ? (
            <p className="px-4 py-3 text-sm text-muted">Searching...</p>
          ) : hits.length === 0 ? (
            <p className="px-4 py-3 text-sm text-muted">No articles found - try different words.</p>
          ) : (
            <ul className="max-h-96 overflow-y-auto">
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
                    <p className="mt-0.5 text-sm font-semibold leading-snug text-ink-950 line-clamp-2">{h.title}</p>
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={go}
                  className="block w-full px-4 py-2.5 text-left text-xs font-bold uppercase tracking-wider text-accent transition hover:bg-ink-800/5"
                >
                  See all results &rarr;
                </button>
              </li>
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
