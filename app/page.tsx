import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Medal, Scale, Star, TrendingUp, Zap } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { getArticles, articleTypeLabels, formatArticleDate } from "@/lib/articles";
import { topics } from "@/lib/editorial";
import { getCatalog } from "@/lib/products";
import { formatINR } from "@/lib/store";
import { faqJsonLd, jsonLdPayload } from "@/lib/seo";
import { faqs } from "@/lib/faq";

export const metadata: Metadata = {
  title: { absolute: "GPLMart - Software Reviews, AI Tool Comparisons & Tech Guides" },
  description:
    "Independent, in-depth software reviews, AI tool comparisons, ranked roundups and practical tech guides - tested and written for real users, updated daily.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "GPLMart",
    title: "GPLMart - Software Reviews, AI Tool Comparisons & Tech Guides",
    description:
      "Independent software reviews, AI tool comparisons, ranked roundups and practical tech guides - updated daily.",
    url: "/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "GPLMart - software reviews and tech guides" }],
  },
};

function Stars({ rating, size = "size-3.5" }: { rating: number; size?: string }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} aria-hidden className={`${size} ${i <= Math.round(rating) ? "fill-accent text-accent" : "text-line-strong"}`} />
      ))}
    </span>
  );
}

export default function HomePage() {
  const jsonLd = jsonLdPayload(faqJsonLd(faqs));
  const articles = getArticles();
  const [featured, ...rest] = articles;
  const latest = rest.slice(0, 5);
  const reviews = articles.filter((a) => a.type === "review").slice(0, 3);
  const comparisonsAndRoundups = articles.filter((a) => a.type === "comparison" || a.type === "roundup").slice(0, 4);
  const products = getCatalog().items.filter((p) => p.pricePaise).slice(0, 4);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      {/* Hero - editorial masthead */}
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div aria-hidden className="absolute -top-44 left-1/2 h-[26rem] w-[52rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
        <Container className="relative py-12 sm:py-16">
          <div className="animate-rise mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-semibold text-accent">
              <Zap aria-hidden className="size-3.5" />
              Independent. Tested. Updated daily.
            </p>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Software, AI &amp; tech,
              <br />
              <span className="text-gradient">reviewed like it matters</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl font-display text-lg text-pretty text-muted">
              The software buyer&apos;s publication: what to pay for, what to get free. Long-form reviews,
              comparisons, open-source alternatives and practical guides - no sponsored scores, no thin content, no hype.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/blog" size="lg">
                Start reading <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href="/topics" variant="secondary" size="lg">
                Browse topics
              </ButtonLink>
            </div>
          </div>

          {/* Trending strip */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-2 gap-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-subtle">
              <TrendingUp aria-hidden className="size-3.5 text-accent" /> Covering now
            </span>
            {topics.slice(0, 8).map((t) => (
              <Link
                key={t.slug}
                href={`/topics/${t.slug}`}
                className="rounded-full border border-line bg-ink-900 px-3.5 py-1.5 text-xs font-medium text-muted transition hover:border-accent/50 hover:text-accent"
              >
                {t.name}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured + latest articles - magazine layout */}
      {featured && (
        <Section className="border-b border-line">
          <SectionHeading
            eyebrow="The latest"
            title="Fresh from the editorial desk"
            description="New long-form articles published every day - guides, reviews, comparisons and analysis."
          />
          <div className="grid gap-5 lg:grid-cols-2">
            {/* Featured article - large card */}
            <Link
              href={`/blog/${featured.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-ink-900 transition hover:border-accent/50"
            >
              <div className="relative aspect-[1200/630] w-full overflow-hidden border-b border-line">
                <Image
                  src={`/img/articles/${featured.slug}.svg`}
                  alt={featured.title}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-[1.02]"
                  unoptimized
                  priority
                />
              </div>
              <div className="flex flex-1 flex-col gap-2.5 p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>{articleTypeLabels[featured.type]}</Badge>
                  <span className="text-xs text-subtle">{formatArticleDate(featured.publishedAt)} &middot; {featured.readMin} min read</span>
                </div>
                <h3 className="font-display text-2xl font-semibold leading-snug transition group-hover:text-accent">{featured.title}</h3>
                <p className="text-sm text-muted line-clamp-2">{featured.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-accent">
                  Read the article <ArrowRight aria-hidden className="size-3.5" />
                </span>
              </div>
            </Link>

            {/* Latest list */}
            <div className="flex flex-col gap-3">
              {latest.map((a) => (
                <Link
                  key={a.slug}
                  href={`/blog/${a.slug}`}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-ink-900/60 p-4 transition hover:border-accent/50"
                >
                  <div className="relative hidden aspect-[1200/630] w-28 shrink-0 overflow-hidden rounded-lg border border-line sm:block">
                    <Image src={`/img/articles/${a.slug}.svg`} alt="" fill className="object-cover" unoptimized />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <Badge>{articleTypeLabels[a.type]}</Badge>
                      <span className="text-[11px] text-subtle">{a.readMin} min</span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-semibold leading-snug transition group-hover:text-accent line-clamp-2">{a.title}</h3>
                    <p className="mt-0.5 text-xs text-subtle">{formatArticleDate(a.publishedAt)}</p>
                  </div>
                  <ArrowRight aria-hidden className="size-4 shrink-0 text-subtle transition group-hover:translate-x-0.5 group-hover:text-accent" />
                </Link>
              ))}
              <div className="pt-1 text-center">
                <ButtonLink href="/blog" variant="ghost">All articles <ArrowRight aria-hidden className="size-4" /></ButtonLink>
              </div>
            </div>
          </div>
        </Section>
      )}

      {/* Reviews strip */}
      {reviews.length > 0 && (
        <Section className="border-b border-line bg-ink-900/30">
          <SectionHeading
            eyebrow="Tested & scored"
            title="Latest reviews"
            description="Every review scored against the same standard - real usage, honest weaknesses, no vendor input."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <Link key={r.slug} href={`/blog/${r.slug}`} className="group flex flex-col gap-2 rounded-2xl border border-line bg-ink-900 p-6 transition hover:border-accent/50">
                <div className="flex items-center gap-2">
                  <Badge>Review</Badge>
                  {typeof r.rating === "number" && <Stars rating={r.rating} />}
                </div>
                <h3 className="font-display text-lg font-semibold leading-snug transition group-hover:text-accent">{r.title}</h3>
                <p className="text-sm text-muted line-clamp-2">{r.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-accent">Read review <ArrowRight aria-hidden className="size-3.5" /></span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      {/* Comparisons & roundups */}
      {comparisonsAndRoundups.length > 0 && (
        <Section className="border-b border-line">
          <SectionHeading
            eyebrow="Decisions, simplified"
            title="Comparisons & ranked roundups"
            description="Head-to-head verdicts and ranked picks - the fastest way to choose the right tool."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {comparisonsAndRoundups.map((a) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} className="group flex items-center gap-4 rounded-2xl border border-line bg-ink-900/60 p-5 transition hover:border-accent/50">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                  {a.type === "roundup" ? <Medal aria-hidden className="size-5" /> : <Scale aria-hidden className="size-5" />}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-base font-semibold leading-snug transition group-hover:text-accent line-clamp-2">{a.title}</h3>
                  <p className="mt-0.5 text-xs text-subtle">{articleTypeLabels[a.type]} &middot; {a.readMin} min read</p>
                </div>
                <ArrowRight aria-hidden className="size-4 shrink-0 text-subtle transition group-hover:text-accent" />
              </Link>
            ))}
          </div>
        </Section>
      )}

      {/* Topics grid */}
      <Section className="border-b border-line bg-ink-900/30">
        <SectionHeading
          eyebrow="Coverage areas"
          title="What we cover"
          description="Twelve categories, one standard: tested, specific, honest."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((t) => {
            const count = articles.filter((a) => a.topic === t.slug).length;
            return (
              <Link key={t.slug} href={`/topics/${t.slug}`} className="group rounded-2xl border border-line bg-ink-900 p-5 transition hover:border-accent/50">
                <h3 className="font-display text-base font-semibold transition group-hover:text-accent">{t.name}</h3>
                <p className="mt-1 text-xs text-subtle">{count > 0 ? `${count} article${count === 1 ? "" : "s"}` : "Coverage in progress"}</p>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* Store - our digital products */}
      {products.length > 0 && (
        <Section>
          <SectionHeading
            eyebrow="From our workshop"
            title="Digital tools we build & sell"
            description="Templates, ebooks, spreadsheet systems and the complete Shopify Liquid bundle - made by us, priced per item."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-ink-900 transition hover:border-accent/50">
                <div className="relative aspect-[1200/630] w-full overflow-hidden border-b border-line">
                  <Image src={`/img/products/${p.slug}.svg`} alt={p.title} fill className="object-cover transition duration-300 group-hover:scale-[1.02]" unoptimized />
                </div>
                <div className="flex flex-1 flex-col gap-1.5 p-5">
                  <h3 className="font-display text-base font-semibold leading-snug transition group-hover:text-accent">{p.title}</h3>
                  <p className="text-sm font-semibold text-accent">{formatINR(p.pricePaise!)}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <ButtonLink href="/products" variant="secondary">Browse all digital products <ArrowRight aria-hidden className="size-4" /></ButtonLink>
          </div>
        </Section>
      )}
    </>
  );
}
