import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight, HelpCircle, Star, ThumbsDown, ThumbsUp, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { getArticles, getArticle, articleTypeLabels, formatArticleDate } from "@/lib/articles";
import { getTopic } from "@/lib/editorial";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    keywords: a.keywords,
    alternates: { canonical: `/blog/${a.slug}` },
    openGraph: {
      type: "article",
      title: `${a.title} | GPLMart`,
      description: a.excerpt,
      url: `/blog/${a.slug}`,
      images: [{ url: `/img/articles/${a.slug}.svg`, width: 1200, height: 630, alt: a.title }],
    },
    twitter: { card: "summary_large_image", title: `${a.title} | GPLMart`, description: a.excerpt },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const topic = getTopic(a.topic);
  const related = getArticles().filter((x) => x.slug !== a.slug && x.topic === a.topic).slice(0, 3);

  const articleLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": a.type === "review" ? "Review" : "Article",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.publishedAt,
    dateModified: a.publishedAt,
    author: { "@type": "Organization", name: "GPLMart" },
    publisher: { "@type": "Organization", name: "GPLMart" },
    image: absoluteUrl(`/img/articles/${a.slug}.svg`),
    mainEntityOfPage: absoluteUrl(`/blog/${a.slug}`),
  };
  if (a.type === "review" && typeof a.rating === "number") {
    articleLd.itemReviewed = { "@type": "SoftwareApplication", name: a.title.replace(/\s+review.*$/i, ""), applicationCategory: a.topic };
    articleLd.reviewRating = { "@type": "Rating", ratingValue: a.rating, bestRating: 5, worstRating: 1 };
  }
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: a.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHeader
        title={a.title}
        description={a.excerpt}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Articles", href: "/blog" },
          { label: topic?.name ?? "Article" },
        ]}
      />
      <Container className="py-10">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-accent/40 bg-accent/10 text-accent">{articleTypeLabels[a.type]}</Badge>
            <Link href={`/topics/${a.topic}`}>
              <Badge className="transition hover:border-accent/50">{topic?.name ?? a.topic}</Badge>
            </Link>
            <span className="text-xs text-subtle">
              {formatArticleDate(a.publishedAt)}
              {" "}&middot; {a.readMin} min read
            </span>
          </div>

          {/* Rating + pros/cons for reviews & comparisons */}
          {typeof a.rating === "number" && (
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-accent/30 bg-accent/5 px-5 py-4">
              <span className="font-display text-3xl font-semibold text-accent">{a.rating.toFixed(1)}</span>
              <div>
                <div className="flex items-center gap-0.5" aria-label={`${a.rating} out of 5`}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} aria-hidden className={`size-4 ${i <= Math.round(a.rating!) ? "fill-accent text-accent" : "text-line-strong"}`} />
                  ))}
                </div>
                <p className="mt-0.5 text-xs text-subtle">GPLMart editorial score</p>
              </div>
            </div>
          )}
          {(a.pros?.length || a.cons?.length) && (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {a.pros && a.pros.length > 0 && (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5">
                  <p className="flex items-center gap-1.5 font-display text-sm font-semibold text-emerald-600">
                    <ThumbsUp aria-hidden className="size-4" /> {a.type === "comparison" ? "Where it wins" : "Pros"}
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    {a.pros.map((p) => (
                      <li key={p.slice(0, 40)} className="flex gap-2 text-sm leading-relaxed text-muted">
                        <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {a.cons && a.cons.length > 0 && (
                <div className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-5">
                  <p className="flex items-center gap-1.5 font-display text-sm font-semibold text-rose-500">
                    <ThumbsDown aria-hidden className="size-4" /> {a.type === "comparison" ? "Where it falls short" : "Cons"}
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    {a.cons.map((p) => (
                      <li key={p.slice(0, 40)} className="flex gap-2 text-sm leading-relaxed text-muted">
                        <X aria-hidden className="mt-0.5 size-3.5 shrink-0 text-rose-500" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="relative mt-6 aspect-[1200/630] w-full overflow-hidden rounded-2xl border border-line">
            <Image src={`/img/articles/${a.slug}.svg`} alt={a.title} fill className="object-cover" unoptimized priority />
          </div>

          {/* Table of contents */}
          <nav className="mt-8 rounded-2xl border border-line bg-ink-900/40 p-5">
            <p className="font-display text-xs font-semibold uppercase tracking-wide text-subtle">In this article</p>
            <ul className="mt-2.5 space-y-1.5">
              {a.sections.map((s, i) => (
                <li key={s.h}>
                  <a href={`#section-${i}`} className="flex items-center gap-1.5 text-sm text-muted transition hover:text-accent">
                    <ChevronRight aria-hidden className="size-3.5 text-accent" /> {s.h}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className="flex items-center gap-1.5 text-sm text-muted transition hover:text-accent">
                  <ChevronRight aria-hidden className="size-3.5 text-accent" /> Frequently asked questions
                </a>
              </li>
            </ul>
          </nav>

          {/* Body */}
          <div className="mt-10 space-y-10">
            {a.sections.map((s, i) => (
              <section key={s.h} id={`section-${i}`} className="scroll-mt-24">
                <h2 className="font-display text-2xl font-semibold">{s.h}</h2>
                {s.paras.map((p, j) => (
                  <p key={j} className="mt-3 leading-relaxed text-muted">{p}</p>
                ))}
                {s.list && s.list.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {s.list.map((li) => (
                      <li key={li.slice(0, 40)} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* FAQ */}
          <div id="faq" className="mt-12 scroll-mt-24 rounded-2xl border border-line bg-ink-900/40 p-6">
            <p className="flex items-center gap-2 font-display text-lg font-semibold">
              <HelpCircle aria-hidden className="size-5 text-accent" /> Frequently asked questions
            </p>
            <div className="mt-4 space-y-5">
              {a.faq.map((f) => (
                <div key={f.q}>
                  <p className="font-medium text-fg">{f.q}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom line */}
          <div className="mt-8 rounded-2xl border border-line-strong bg-ink-900 p-6">
            <p className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-accent">
              <Check aria-hidden className="size-4" /> Bottom line
            </p>
            <p className="mt-2 leading-relaxed text-fg">{a.bottomLine}</p>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-xl font-semibold">More in {topic?.name ?? "this topic"}</h2>
              <div className="mt-4 grid gap-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-xl border border-line bg-ink-900/60 p-4 transition hover:border-accent/50"
                  >
                    <div>
                      <p className="font-display text-sm font-semibold transition group-hover:text-accent">{r.title}</p>
                      <p className="mt-0.5 text-xs text-subtle">{r.readMin} min read</p>
                    </div>
                    <ChevronRight aria-hidden className="size-4 shrink-0 text-subtle transition group-hover:text-accent" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <p className="mt-8 text-sm">
            <Link href="/blog" className="text-accent underline">All articles</Link>
          </p>
        </div>
      </Container>
    </>
  );
}
