import type { Metadata } from "next";
import Image from "next/image";
import { ResponsiveArt } from "@/components/ui/responsive-art";
import Link from "next/link";
import { ArrowRight, Star, TrendingUp, Telescope } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getArticles, articleTypeLabels, formatArticleDate, timeAgo, type Article } from "@/lib/articles";
import { topics, getTopic } from "@/lib/editorial";
import { getAuthor } from "@/lib/authors";
import { getCatalog } from "@/lib/products";
import { formatUSD } from "@/lib/store";
import { faqJsonLd, jsonLdPayload } from "@/lib/seo";
import { faqs } from "@/lib/faq";

export const metadata: Metadata = {
  title: { absolute: "GPLMart - Software Reviews, Open Source Alternatives & Tech Guides" },
  description:
    "The software buyer's publication: independent reviews, head-to-head comparisons, open-source alternatives and practical guides. What to pay for, what to get free.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "GPLMart",
    title: "GPLMart - Software Reviews, Open Source Alternatives & Tech Guides",
    description: "The software buyer's publication: what to pay for, what to get free.",
    url: "/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "GPLMart - software reviews and tech guides" }],
  },
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{children}</p>;
}

function Byline({ a, className = "" }: { a: Article; className?: string }) {
  const author = getAuthor(a.author);
  return (
    <p className={`text-xs text-subtle ${className}`}>
      By <span className="font-semibold text-fg">{author.name}</span> &middot; {formatArticleDate(a.publishedAt)} &middot; {a.readMin} min read
    </p>
  );
}
// ISR with hourly revalidation - trending timestamps and fresh articles stay
// accurate enough between the three daily content deploys.
export const revalidate = 3600;

export default function HomePage() {
  const jsonLd = jsonLdPayload(faqJsonLd(faqs));
  const articles = getArticles();
  const [featured, ...rest] = articles;
  const secondary = rest.slice(0, 4);
  const latest = rest.slice(4, 12);
  const reviews = articles.filter((a) => a.type === "review" || a.type === "comparison").slice(0, 3);
  const openSource = articles.filter((a) => a.topic === "open-source").slice(0, 3);
  const trending = articles.filter((a) => a.trending).slice(0, 4);
  const future = articles.filter((a) => a.topic === "future").slice(0, 3);
  const products = getCatalog().items.filter((p) => p.priceUsdCents).slice(0, 4);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      {/* Dateline strip - newspaper front-page chrome. No marketing hero. */}
      <div className="border-b border-line bg-ink-900">
        <Container className="py-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line/60 pb-2.5">
            <h1 className="font-display text-base font-bold tracking-tight text-fg">
              The software buyer&apos;s publication — <span className="text-accent">what to pay for, what to get free.</span>
            </h1>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
              {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })} · International edition
            </p>
          </div>
          <nav className="mt-2.5 hidden flex-wrap items-center gap-x-4 gap-y-1.5 md:flex" aria-label="Coverage areas">
            {topics.slice(0, 8).map((t) => (
              <Link key={t.slug} href={`/topics/${t.slug}`} className="group inline-flex items-center gap-1.5 py-1.5 -my-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted transition hover:text-fg">
                <span className="size-1.5 rounded-full transition group-hover:scale-125" style={{ backgroundColor: t.color }} />
                {t.name}
              </Link>
            ))}
          </nav>
        </Container>
      </div>

      {/* Lead stories - newspaper front page */}
      {featured && (
        <Container className="py-8 sm:py-10">
          <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
            {/* Featured lead story */}
            <Link href={`/blog/${featured.slug}`} aria-label={featured.title} className="group block">
              <div className="relative aspect-[1200/630] w-full overflow-hidden rounded-lg border border-line">
                <ResponsiveArt
                  src={featured.coverImage ?? `/img/articles/${featured.slug}.svg`}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.015]"
                  sizes="(max-width: 1024px) 100vw, 900px"
                  priority
                />
              </div>
              <div className="mt-4">
                <Eyebrow>{articleTypeLabels[featured.type]} &middot; {getTopic(featured.topic)?.name}</Eyebrow>
                <h2 className="mt-2 font-display text-3xl font-bold leading-[1.15] tracking-tight text-balance transition group-hover:text-accent sm:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-3 leading-relaxed text-muted line-clamp-2">{featured.excerpt}</p>
                <Byline a={featured} className="mt-3" />
              </div>
            </Link>

            {/* Secondary stories */}
            <div className="flex flex-col divide-y divide-line lg:border-l lg:border-line lg:pl-8">
              {secondary.map((a) => (
                <Link key={a.slug} href={`/blog/${a.slug}`} className="group flex gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="relative hidden aspect-[1200/630] w-32 shrink-0 overflow-hidden rounded-md border border-line sm:block">
                    <ResponsiveArt src={a.coverImage ?? `/img/articles/${a.slug}.svg`} alt="" className="absolute inset-0 h-full w-full object-cover" sizes="(max-width: 1024px) 33vw, 300px" />
                  </div>
                  <div className="min-w-0">
                    <Eyebrow>{articleTypeLabels[a.type]}</Eyebrow>
                    <h2 className="mt-1 font-display text-lg font-bold leading-snug transition group-hover:text-accent line-clamp-2">{a.title}</h2>
                    <Byline a={a} className="mt-1.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      )}

      {/* Trending now - what the world is searching this hour */}
      {trending.length > 0 && (
        <section className="border-t border-line bg-ink-900/50">
          <Container className="py-10">
            <div className="mb-7 flex items-end justify-between gap-4">
              <div>
                <Eyebrow><span className="inline-flex items-center gap-1.5"><TrendingUp aria-hidden className="size-3.5" /> Trending now</span></Eyebrow>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight sm:text-3xl">What the world is searching</h2>
                <p className="mt-2 max-w-xl text-sm text-muted">Live search trends from the US, Canada, UK and Australia — the technology stories behind them, analyzed.</p>
              </div>
              <ButtonLink href="/trending" variant="ghost">All trending <ArrowRight aria-hidden className="size-4" /></ButtonLink>
            </div>
            <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
              {trending.map((a, i) => (
                <Link key={a.slug} href={`/blog/${a.slug}`} className="group">
                  <div className="flex items-start gap-3">
                    <span className="font-display text-4xl font-bold leading-none text-accent/40">{i + 1}</span>
                    <div className="min-w-0">
                      <span className="flex flex-wrap items-center gap-1.5">
                        {a.trendTraffic && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">
                            <TrendingUp aria-hidden className="size-2.5" /> {a.trendTraffic} searches
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 rounded-full bg-ink-800 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-subtle">
                          {timeAgo(a.publishedAt)}
                        </span>
                      </span>
                      <h3 className="mt-1.5 font-display text-base font-bold leading-snug transition group-hover:text-accent line-clamp-3">{a.title}</h3>
                      <Byline a={a} className="mt-1.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Latest articles - dense grid */}
      {latest.length > 0 && (
        <section className="border-t border-line bg-ink-900/50">
          <Container className="py-10">
            <div className="mb-7 flex items-end justify-between gap-4">
              <div>
                <Eyebrow>The latest</Eyebrow>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight sm:text-3xl">Fresh from the desk</h2>
              </div>
              <ButtonLink href="/blog" variant="ghost">All articles <ArrowRight aria-hidden className="size-4" /></ButtonLink>
            </div>
            <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
              {latest.map((a) => (
                <Link key={a.slug} href={`/blog/${a.slug}`} className="group">
                  <div className="relative aspect-[1200/630] w-full overflow-hidden rounded-md border border-line">
                    <ResponsiveArt src={a.coverImage ?? `/img/articles/${a.slug}.svg`} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" />
                  </div>
                  <Eyebrow><span className="mt-3 inline-block">{articleTypeLabels[a.type]}</span></Eyebrow>
                  <h3 className="mt-1 font-display text-base font-bold leading-snug transition group-hover:text-accent line-clamp-2">{a.title}</h3>
                  <Byline a={a} className="mt-1.5" />
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Reviews & comparisons */}
      {reviews.length > 0 && (
        <section className="border-t border-line">
          <Container className="py-10">
            <div className="mb-7 flex items-end justify-between gap-4">
              <div>
                <Eyebrow>Tested &amp; scored</Eyebrow>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight sm:text-3xl">Reviews &amp; verdicts</h2>
              </div>
              <ButtonLink href="/reviews" variant="ghost">All reviews <ArrowRight aria-hidden className="size-4" /></ButtonLink>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {reviews.map((a) => (
                <Link key={a.slug} href={`/blog/${a.slug}`} className="group flex flex-col overflow-hidden rounded-lg border border-line bg-ink-900 transition hover:border-accent/50">
                  <div className="relative aspect-[1200/630] w-full overflow-hidden border-b border-line">
                    <ResponsiveArt src={a.coverImage ?? `/img/articles/${a.slug}.svg`} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" />
                    {typeof a.rating === "number" && (
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-sm font-bold text-ink-950 shadow-sm">
                        <Star aria-hidden className="size-3.5 fill-accent text-accent" /> {a.rating.toFixed(1)}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <Eyebrow>{articleTypeLabels[a.type]}</Eyebrow>
                    <h3 className="mt-2 font-display text-xl font-bold leading-snug transition group-hover:text-accent">{a.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-3">{a.excerpt}</p>
                    <Byline a={a} className="mt-auto pt-4" />
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Open source lane - the brand specialty */}
      {openSource.length > 0 && (
        <section className="border-t border-line bg-ink-900/50">
          <Container className="py-10">
            <div className="mb-7 flex items-end justify-between gap-4">
              <div>
                <Eyebrow>Open source &amp; free alternatives</Eyebrow>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight sm:text-3xl">What you can get free</h2>
              </div>
              <ButtonLink href="/topics/open-source" variant="ghost">The open source desk <ArrowRight aria-hidden className="size-4" /></ButtonLink>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {openSource.map((a) => (
                <Link key={a.slug} href={`/blog/${a.slug}`} className="group flex gap-4">
                  <div className="relative aspect-[1200/630] w-36 shrink-0 overflow-hidden rounded-md border border-line">
                    <ResponsiveArt src={a.coverImage ?? `/img/articles/${a.slug}.svg`} alt="" className="absolute inset-0 h-full w-full object-cover" sizes="(max-width: 1024px) 33vw, 300px" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold leading-snug transition group-hover:text-accent line-clamp-3">{a.title}</h3>
                    <Byline a={a} className="mt-2" />
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* The Future - forecasts and what-comes-next */}
      {future.length > 0 && (
        <section className="border-t border-line">
          <Container className="py-10">
            <div className="mb-7 flex items-end justify-between gap-4">
              <div>
                <Eyebrow><span className="inline-flex items-center gap-1.5"><Telescope aria-hidden className="size-3.5" /> The future</span></Eyebrow>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight sm:text-3xl">What happens next</h2>
                <p className="mt-2 max-w-xl text-sm text-muted">AI, computing, companies and products over the next 2-10 years — evidence-based forecasts, not science fiction.</p>
              </div>
              <ButtonLink href="/topics/future" variant="ghost">The future desk <ArrowRight aria-hidden className="size-4" /></ButtonLink>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {future.map((a) => (
                <Link key={a.slug} href={`/blog/${a.slug}`} className="group flex flex-col rounded-lg border border-line bg-ink-900 p-5 transition hover:border-accent/50">
                  <Eyebrow>{articleTypeLabels[a.type]}</Eyebrow>
                  <h3 className="mt-2 font-display text-xl font-bold leading-snug transition group-hover:text-accent">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-3">{a.excerpt}</p>
                  <Byline a={a} className="mt-auto pt-4" />
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Coverage areas - vivid topic tiles */}
      <section className="border-t border-line">
        <Container className="py-10">
          <Eyebrow>Coverage areas</Eyebrow>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight sm:text-3xl">What we cover</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((t) => {
              const count = articles.filter((a) => a.topic === t.slug).length;
              return (
                <Link
                  key={t.slug}
                  href={`/topics/${t.slug}`}
                  className="group relative overflow-hidden rounded-xl p-5 text-white transition hover:shadow-card"
                  style={{ background: `linear-gradient(135deg, ${t.color} 0%, ${t.color}dd 100%)` }}
                >
                  <span className="pointer-events-none absolute -right-6 -top-10 size-32 rounded-full bg-white/10" />
                  <span className="pointer-events-none absolute -bottom-12 -left-4 size-28 rounded-full bg-black/10" />
                  <h3 className="relative font-display text-lg font-bold leading-snug">{t.name}</h3>
                  <p className="relative mt-1.5 text-sm leading-relaxed text-white/85 line-clamp-2">{t.description}</p>
                  <p className="relative mt-3 text-xs font-bold uppercase tracking-wider text-white/70 transition group-hover:text-white">
                    {count > 0 ? `${count} article${count === 1 ? "" : "s"}` : "Coming soon"} <span className="inline-block transition-transform group-hover:translate-x-0.5">&rarr;</span>
                  </p>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Store - small, clearly separated */}
      {products.length > 0 && (
        <section className="border-t border-line bg-ink-900/50">
          <Container className="py-10">
            <div className="mb-7 flex items-end justify-between gap-4">
              <div>
                <Eyebrow>From our workshop</Eyebrow>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight sm:text-3xl">Digital tools we build ourselves</h2>
                <p className="mt-2 max-w-xl text-sm text-muted">Templates, ebooks, spreadsheet systems and the Shopify Liquid bundle. One-time purchases that fund the publication — they never influence it.</p>
              </div>
              <ButtonLink href="/products" variant="ghost">All products <ArrowRight aria-hidden className="size-4" /></ButtonLink>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((p) => (
                <Link key={p.slug} href={`/products/${p.slug}`} aria-label={p.title} className="group overflow-hidden rounded-lg border border-line bg-ink-900 transition hover:border-accent/50">
                  <div className="relative aspect-[1200/630] w-full overflow-hidden border-b border-line">
                    <Image src={p.image ?? `/img/products/${p.slug}.svg`} alt="" fill className="object-cover transition duration-300 group-hover:scale-[1.02]" unoptimized />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-sm font-bold leading-snug transition group-hover:text-accent">{p.title}</h3>
                    <p className="mt-1 text-sm font-bold text-accent">{formatUSD(p.priceUsdCents!)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
