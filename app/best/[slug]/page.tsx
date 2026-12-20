import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, ClipboardCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { roundups, getRoundup } from "@/lib/roundups";
import { software } from "@/lib/software-data";
import { getTopic } from "@/lib/editorial";
import { formatINR } from "@/lib/store";
import { absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return roundups.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = getRoundup(slug);
  if (!r) return {};
  return {
    title: r.title,
    description: r.excerpt,
    keywords: r.keywords,
    alternates: { canonical: `/best/${r.slug}` },
    openGraph: { type: "article", title: `${r.title} | GPLMart`, description: r.excerpt, url: `/best/${r.slug}` },
  };
}

export default async function RoundupPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getRoundup(slug);
  if (!r) notFound();
  const topic = getTopic(r.topic);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: r.title,
    description: r.excerpt,
    datePublished: r.date,
    author: { "@type": "Organization", name: "GPLMart" },
    mainEntityOfPage: absoluteUrl(`/best/${r.slug}`),
  };
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: r.picks.map((p) => ({
      "@type": "ListItem",
      position: p.rank,
      name: p.productName,
      ...(p.productSlug ? { url: absoluteUrl(`/software/${p.productSlug}`) } : {}),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      <PageHeader
        title={r.title}
        description={r.excerpt}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Best of", href: "/best" },
          { label: topic?.name ?? "Roundup" },
        ]}
      />
      <Container className="py-10">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{topic?.name ?? r.topic}</Badge>
            <span className="text-xs text-subtle">
              {new Date(`${r.date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
              {" "}&middot; {r.readMin} min read
            </span>
          </div>

          <p className="mt-6 leading-relaxed text-muted">{r.intro}</p>

          <div className="mt-8 space-y-6">
            {r.picks.map((pick) => {
              const product = pick.productSlug ? software.find((s) => s.slug === pick.productSlug) : undefined;
              return (
                <article key={pick.rank} className="rounded-2xl border border-line bg-ink-900/60 p-6">
                  <div className="flex items-start gap-4">
                    <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl font-display text-lg font-bold ${pick.rank === 1 ? "border border-accent/50 bg-accent/10 text-accent" : "border border-line bg-ink-800 text-muted"}`}>
                      {pick.rank}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h2 className="font-display text-lg font-semibold">{pick.productName}</h2>
                        <span className="text-sm font-medium text-accent">{pick.verdict}</span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{pick.why}</p>
                      <p className="mt-2 text-sm text-subtle"><span className="font-medium text-ink-100">Best for:</span> {pick.bestFor}</p>
                      {product && (
                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          <span className="font-display text-lg font-semibold text-accent">{formatINR(product.pricePaise)}</span>
                          <ButtonLink href={`/software/${product.slug}`} className="!px-3.5 !py-1.5 text-sm">Check price</ButtonLink>
                          {product.affiliateUrl && (
                            <a
                              href={product.affiliateUrl}
                              target="_blank"
                              rel="noopener sponsored"
                              className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-accent"
                            >
                              Official store <ArrowUpRight aria-hidden className="size-3.5" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl border border-line bg-ink-900/40 p-6">
            <p className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-accent">
              <ClipboardCheck aria-hidden className="size-4" /> How we chose
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{r.howWeChose}</p>
          </div>

          <div className="mt-6 rounded-2xl border border-line-strong bg-ink-900 p-6">
            <p className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-accent">
              <Check aria-hidden className="size-4" /> Bottom line
            </p>
            <p className="mt-2 leading-relaxed text-ink-100">{r.bottomLine}</p>
          </div>

          <p className="mt-8 text-xs leading-relaxed text-subtle">
            Disclosure: GPLMart sells software licenses and may earn a commission if you buy through links in this roundup.
            Rankings are editorial - we do not accept payment for placement, and vendors do not review content before publication.
          </p>

          <p className="mt-4 text-sm">
            <Link href="/best" className="text-accent underline">All roundups</Link>
          </p>
        </div>
      </Container>
    </>
  );
}
