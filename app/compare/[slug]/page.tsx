import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Scale, Trophy } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { comparisons, getComparison, comparisonProducts } from "@/lib/compare";
import { formatINR } from "@/lib/store";
import { absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return comparisons.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) return {};
  return {
    title: c.title,
    description: c.excerpt,
    keywords: c.keywords,
    alternates: { canonical: `/compare/${c.slug}` },
    openGraph: { type: "article", title: `${c.title} | GPLMart`, description: c.excerpt, url: `/compare/${c.slug}` },
  };
}

function winnerBadge(winner: "a" | "b" | "tie" | undefined, side: "a" | "b") {
  if (!winner || winner === "tie") return null;
  if (winner !== side) return null;
  return <Trophy aria-hidden className="ml-1 inline size-3.5 text-accent" />;
}

export default async function ComparisonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) notFound();
  const { a, b } = comparisonProducts(c);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.title,
    description: c.excerpt,
    datePublished: c.date,
    author: { "@type": "Organization", name: "GPLMart" },
    mainEntityOfPage: absoluteUrl(`/compare/${c.slug}`),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <PageHeader
        title={c.title}
        description={c.excerpt}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Comparisons", href: "/compare" },
          { label: c.title },
        ]}
      />
      <Container className="py-10">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Comparison</Badge>
            <span className="text-xs text-subtle">
              {new Date(`${c.date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
              {" "}&middot; {c.readMin} min read
            </span>
          </div>

          {/* Quick verdict */}
          <div className="mt-6 rounded-2xl border border-accent/40 bg-accent/5 p-6">
            <p className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-accent">
              <Scale aria-hidden className="size-4" /> Quick verdict
            </p>
            <p className="mt-2 text-ink-100">{c.quickVerdict}</p>
          </div>

          {/* Price cards */}
          {a && b && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { p: a, official: c.aOfficialPrice, best: c.bestFor.a },
                { p: b, official: c.bOfficialPrice, best: c.bestFor.b },
              ].map(({ p, official, best }) => (
                <div key={p.slug} className="rounded-2xl border border-line bg-ink-900/60 p-5">
                  <h2 className="font-display text-lg font-semibold">{p.name}</h2>
                  <p className="mt-1 font-display text-2xl font-semibold text-accent">{formatINR(p.pricePaise)}</p>
                  <p className="text-xs text-subtle">official: {official}</p>
                  <p className="mt-3 text-sm text-muted"><span className="font-medium text-ink-100">Best for:</span> {best}</p>
                  <div className="mt-4 flex flex-col gap-2">
                    <ButtonLink href={`/software/${p.slug}`} className="w-full">View product &amp; price</ButtonLink>
                    {p.affiliateUrl && (
                      <a
                        href={p.affiliateUrl}
                        target="_blank"
                        rel="noopener sponsored"
                        className="inline-flex items-center justify-center gap-1.5 text-sm text-muted transition hover:text-accent"
                      >
                        Buy from official store <ArrowUpRight aria-hidden className="size-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Comparison table */}
          <div className="mt-10 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-line bg-ink-900">
                  <th className="px-4 py-3 text-left font-display text-xs font-semibold uppercase tracking-wide text-subtle">Criteria</th>
                  <th className="px-4 py-3 text-left font-display text-xs font-semibold text-ink-50">{a?.name ?? "A"}</th>
                  <th className="px-4 py-3 text-left font-display text-xs font-semibold text-ink-50">{b?.name ?? "B"}</th>
                </tr>
              </thead>
              <tbody>
                {c.rows.map((r, i) => (
                  <tr key={r.label} className={i % 2 === 0 ? "bg-ink-900/40" : "bg-transparent"}>
                    <td className="px-4 py-3 font-medium text-ink-100">{r.label}</td>
                    <td className="px-4 py-3 text-muted">{r.a}{winnerBadge(r.winner, "a")}</td>
                    <td className="px-4 py-3 text-muted">{r.b}{winnerBadge(r.winner, "b")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Analysis sections */}
          <div className="mt-10 space-y-8">
            {c.sections.map((s) => (
              <section key={s.h}>
                <h2 className="font-display text-xl font-semibold">{s.h}</h2>
                <p className="mt-2 leading-relaxed text-muted">{s.p}</p>
              </section>
            ))}
          </div>

          {/* Bottom line */}
          <div className="mt-10 rounded-2xl border border-line-strong bg-ink-900 p-6">
            <p className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-accent">
              <Check aria-hidden className="size-4" /> Bottom line
            </p>
            <p className="mt-2 leading-relaxed text-ink-100">{c.bottomLine}</p>
          </div>

          {/* Disclosure */}
          <p className="mt-8 text-xs leading-relaxed text-subtle">
            Disclosure: GPLMart sells software licenses and may earn a commission if you buy through links on this page.
            Our comparisons are written independently - rankings are not sold and no vendor reviews content before publication.
          </p>

          <p className="mt-4 text-sm">
            <Link href="/compare" className="text-accent underline">All comparisons</Link>
          </p>
        </div>
      </Container>
    </>
  );
}
