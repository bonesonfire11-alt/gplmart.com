import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Star, ThumbsDown, ThumbsUp } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { reviews, getReview, reviewProduct } from "@/lib/reviews";
import { getTopic } from "@/lib/editorial";
import { formatINR } from "@/lib/store";
import { absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return reviews.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = getReview(slug);
  if (!r) return {};
  return {
    title: r.title,
    description: r.excerpt,
    keywords: r.keywords,
    alternates: { canonical: `/reviews/${r.slug}` },
    openGraph: { type: "article", title: `${r.title} | GPLMart`, description: r.excerpt, url: `/reviews/${r.slug}` },
  };
}

function Stars({ rating, size = "size-4" }: { rating: number; size?: string }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          aria-hidden
          className={`${size} ${i <= Math.round(rating) ? "fill-accent text-accent" : "text-line-strong"}`}
        />
      ))}
    </span>
  );
}

export default async function ReviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getReview(slug);
  if (!r) notFound();
  const product = reviewProduct(r);
  const topic = getTopic(r.topic);

  const reviewLd = {
    "@context": "https://schema.org",
    "@type": "Review",
    headline: r.title,
    description: r.excerpt,
    datePublished: r.date,
    author: { "@type": "Organization", name: "GPLMart" },
    mainEntityOfPage: absoluteUrl(`/reviews/${r.slug}`),
    itemReviewed: { "@type": "SoftwareApplication", name: r.productName, applicationCategory: "BusinessApplication", operatingSystem: "Windows, macOS, Web" },
    reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 0 },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewLd) }} />
      <PageHeader
        title={r.title}
        description={r.excerpt}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Reviews", href: "/reviews" },
          { label: r.productName },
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

          {/* Score card */}
          <div className="mt-6 grid gap-4 rounded-2xl border border-line-strong bg-ink-900 p-6 sm:grid-cols-[auto_1fr] sm:items-center">
            <div className="flex flex-col items-center gap-1 rounded-xl border border-accent/40 bg-accent/5 px-6 py-4">
              <span className="font-display text-4xl font-bold text-accent">{r.rating}</span>
              <Stars rating={r.rating} />
              <span className="text-[11px] uppercase tracking-wide text-subtle">out of 5</span>
            </div>
            <div>
              <p className="font-display text-lg font-semibold">{r.verdict}</p>
              {product && (
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span className="font-display text-xl font-semibold text-accent">{formatINR(product.pricePaise)}</span>
                  <ButtonLink href={`/software/${product.slug}`}>Check price</ButtonLink>
                  {(product.affiliateUrl || r.officialUrl) && (
                    <a
                      href={product.affiliateUrl ?? r.officialUrl}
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

          {/* Pros/cons */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-mint/30 bg-mint/5 p-5">
              <p className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-mint">
                <ThumbsUp aria-hidden className="size-4" /> What we liked
              </p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {r.pros.map((p) => (
                  <li key={p} className="flex gap-2"><Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-mint" />{p}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-red-400/30 bg-red-400/5 p-5">
              <p className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-red-300">
                <ThumbsDown aria-hidden className="size-4" /> What we didn&apos;t
              </p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {r.cons.map((c) => (
                  <li key={c} className="flex gap-2"><Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-red-300" />{c}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Body */}
          <div className="mt-10 space-y-8">
            {r.sections.map((s) => (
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
            <p className="mt-2 leading-relaxed text-ink-100">{r.bottomLine}</p>
          </div>

          <p className="mt-8 text-xs leading-relaxed text-subtle">
            Disclosure: GPLMart sells software licenses and may earn a commission if you buy through links in this review.
            Scores are editorial - no vendor reviews or approves our content before publication, and we do not accept payment for rankings.
          </p>

          <p className="mt-4 text-sm">
            <Link href="/reviews" className="text-accent underline">All reviews</Link>
          </p>
        </div>
      </Container>
    </>
  );
}
