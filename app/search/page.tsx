import type { Metadata } from "next";
import Link from "next/link";
import { SearchX } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ArticleCard } from "@/components/articles/article-hub";
import { getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Search articles",
  description: "Search GPLMart reviews, comparisons, guides and analysis.",
  alternates: { canonical: "/search" },
  robots: { index: false },
};

export const dynamic = "force-dynamic";

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);

  const results =
    terms.length === 0
      ? []
      : getArticles()
          .map((a) => {
            const title = a.title.toLowerCase();
            const keys = (a.keywords ?? "").toLowerCase();
            const excerpt = a.excerpt.toLowerCase();
            const body = a.sections.map((s) => `${s.h} ${s.paras.join(" ")}`).join(" ").toLowerCase();
            let score = 0;
            for (const t of terms) {
              if (title.includes(t)) score += 10;
              if (keys.includes(t)) score += 5;
              if (excerpt.includes(t)) score += 3;
              if (body.includes(t)) score += 1;
            }
            if (title.includes(query.toLowerCase())) score += 8;
            return { a, score };
          })
          .filter((r) => r.score > 0)
          .sort((x, y) => y.score - x.score)
          .map((r) => r.a);

  return (
    <Container className="py-10 sm:py-14">
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">Search</p>
      <h1 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">
        {query ? <>Results for &ldquo;{query}&rdquo;</> : "Search articles"}
      </h1>

      {query && (
        <p className="mt-2 text-sm text-muted">
          {results.length} article{results.length === 1 ? "" : "s"} found
        </p>
      )}

      {results.length === 0 && query ? (
        <div className="mt-10 flex flex-col items-start gap-3 rounded-2xl border border-dashed border-line-strong p-8">
          <SearchX aria-hidden className="size-8 text-subtle" />
          <p className="text-muted">
            Nothing matched that search. Try broader words - &ldquo;vpn&rdquo;, &ldquo;hosting&rdquo;, &ldquo;password&rdquo; -
            or browse <Link href="/topics" className="font-semibold text-accent underline">all topics</Link>.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </div>
      )}
    </Container>
  );
}
