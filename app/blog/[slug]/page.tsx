import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight, HelpCircle, Star, ThumbsDown, ThumbsUp, X, Zap } from "lucide-react";
import { Container } from "@/components/ui/container";
import { getArticles, getArticle, articleTypeLabels, formatArticleDate } from "@/lib/articles";
import { getTopic } from "@/lib/editorial";
import { getAuthor } from "@/lib/authors";
import { NewsletterBox } from "@/components/articles/newsletter-box";
import { InlineText } from "@/components/articles/inline-text";
import { ResponsiveArt } from "@/components/ui/responsive-art";
import { AuthorAvatar } from "@/components/articles/author-avatar";
import { ShareLinks } from "@/components/articles/share-links";
import { ReadingProgress } from "@/components/articles/reading-progress";
import { ToolIcon } from "@/components/tools/tool-icon";
import { absoluteUrl } from "@/lib/site";
import { calculatorIdsForArticle } from "@/lib/tools/article-links";
import { calculatorUrl, getCalculatorById } from "@/lib/tools/registry";

export const revalidate = 3600;

export async function generateStaticParams() {
  return [];
}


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
      images: [{ url: a.coverImage ?? `/img/articles/${a.slug}.svg`, width: 1200, height: 630, alt: a.title }],
    },
    twitter: { card: "summary_large_image", title: `${a.title} | GPLMart`, description: a.excerpt },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const topic = getTopic(a.topic);
  const author = getAuthor(a.author);
  const related = getArticles().filter((x) => x.slug !== a.slug && x.topic === a.topic).slice(0, 3);
  const mostRead = getArticles().filter((x) => x.slug !== a.slug).slice(0, 5);
  const relatedTools = calculatorIdsForArticle(a.slug).map((id) => getCalculatorById(id));

  const articleLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": a.type === "review" ? "Review" : "Article",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.publishedAt,
    dateModified: a.updatedAt ?? a.publishedAt,
    author: {
      "@type": "Person",
      name: author.name,
      jobTitle: author.role,
      image: absoluteUrl(`/img/authors/${author.slug}.jpg`),
      url: absoluteUrl(`/authors/${author.slug}`),
    },
    publisher: {
      "@type": "Organization",
      name: "GPLMart",
      logo: { "@type": "ImageObject", url: absoluteUrl("/img/logo.png"), width: 512, height: 449 },
    },
    image: absoluteUrl(a.coverImage ?? `/img/articles/${a.slug}.svg`),
    mainEntityOfPage: absoluteUrl(`/blog/${a.slug}`),
    articleSection: topic?.name ?? a.topic,
    inLanguage: "en-US",
    keywords: a.keywords,
    wordCount: a.sections.reduce((acc, s) => acc + s.paras.join(" ").split(/\s+/).length, 0),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: topic?.name ?? a.topic, item: absoluteUrl(`/topics/${a.topic}`) },
      { "@type": "ListItem", position: 3, name: a.title, item: absoluteUrl(`/blog/${a.slug}`) },
    ],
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
      <ReadingProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <Container className="py-8 sm:py-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          {/* ===== Article body column ===== */}
          <article className="min-w-0">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-1.5 text-xs text-subtle" aria-label="Breadcrumb">
              <Link href="/" className="inline-flex min-h-10 items-center py-2 -my-2 transition hover:text-accent">Home</Link>
              <ChevronRight aria-hidden className="size-3" />
              <Link href={`/topics/${a.topic}`} className="inline-flex min-h-10 items-center py-2 -my-2 transition hover:text-accent">{topic?.name ?? a.topic}</Link>
              <ChevronRight aria-hidden className="size-3" />
              <span className="text-fg">{articleTypeLabels[a.type]}</span>
            </nav>

            <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-accent">
              {articleTypeLabels[a.type]}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold leading-[1.15] tracking-tight text-balance sm:text-4xl">
              {a.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">{a.excerpt}</p>

            {/* Byline - the human signal */}
            <div className="mt-6 flex flex-wrap items-center gap-3 border-y border-line py-4">
              <AuthorAvatar slug={author.slug} initials={author.initials} name={author.name} size={44} />
              <div>
                <p className="text-sm font-semibold text-fg">
                  <Link href={`/authors/${author.slug}`} className="transition hover:text-accent">{author.name}</Link>
                </p>
                <p className="text-xs text-subtle">
                  {author.role} &middot; {a.updatedAt ? `Updated ${formatArticleDate(a.updatedAt)}` : formatArticleDate(a.publishedAt)} &middot; {a.readMin} min read
                </p>
              </div>
              <ShareLinks slug={a.slug} title={a.title} />
            </div>

            {/* Rating + pros/cons for reviews & comparisons */}
            {typeof a.rating === "number" && (
              <div className="mt-6 flex items-center gap-4 rounded-lg border border-line bg-ink-800 px-5 py-4">
                <span className="font-display text-4xl font-bold text-accent">{a.rating.toFixed(1)}</span>
                <div>
                  <div className="flex items-center gap-0.5" aria-label={`${a.rating} out of 5`}>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} aria-hidden className={`size-4 ${i <= Math.round(a.rating!) ? "fill-accent text-accent" : "text-line-strong"}`} />
                    ))}
                  </div>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-subtle">
                    <Link href="/how-we-test" className="transition hover:text-accent">GPLMart score</Link>
                  </p>
                </div>
                {a.rating >= 4.3 && (
                  <span className="ml-auto rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-accent">
                    Editor&apos;s Choice
                  </span>
                )}
              </div>
            )}
            {(a.pros?.length || a.cons?.length) && (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {a.pros && a.pros.length > 0 && (
                  <div className="rounded-lg border border-emerald-700/25 bg-emerald-50 p-5">
                    <p className="flex items-center gap-1.5 text-sm font-bold text-emerald-800">
                      <ThumbsUp aria-hidden className="size-4" /> {a.type === "comparison" ? "Where it wins" : "What we liked"}
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {a.pros.map((p) => (
                        <li key={p.slice(0, 40)} className="flex gap-2 text-sm leading-relaxed text-muted">
                          <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-emerald-700" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {a.cons && a.cons.length > 0 && (
                  <div className="rounded-lg border border-rose-700/20 bg-rose-50 p-5">
                    <p className="flex items-center gap-1.5 text-sm font-bold text-rose-700">
                      <ThumbsDown aria-hidden className="size-4" /> {a.type === "comparison" ? "Where it falls short" : "What we didn't"}
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {a.cons.map((p) => (
                        <li key={p.slice(0, 40)} className="flex gap-2 text-sm leading-relaxed text-muted">
                          <X aria-hidden className="mt-0.5 size-3.5 shrink-0 text-rose-600" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            <div className="relative mt-7 aspect-[1200/630] w-full overflow-hidden rounded-lg border border-line">
              <ResponsiveArt src={a.coverImage ?? `/img/articles/${a.slug}.svg`} alt={a.title} className="absolute inset-0 h-full w-full object-cover" sizes="(max-width: 1024px) 100vw, 800px" priority />
            </div>

            {/* Key takeaways - the skimmable answer box, featured-snippet optimized */}
            {a.takeaways && a.takeaways.length > 0 && (
              <div className="mt-8 rounded-lg border border-accent/25 bg-accent/5 p-6">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  <Zap aria-hidden className="size-4 fill-accent" /> Key takeaways
                </p>
                <ul className="mt-4 space-y-2.5">
                  {a.takeaways.map((t) => (
                    <li key={t.slice(0, 40)} className="flex gap-2.5 text-[0.95rem] leading-relaxed text-fg">
                      <Check aria-hidden className="mt-1 size-4 shrink-0 text-accent" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* At-a-glance comparison table - the data visual readers scan first */}
            {a.compareRows && a.compareRows.length > 1 && (
              <div className="mt-8 overflow-x-auto rounded-lg border border-line">
                <table className="w-full min-w-[560px] border-collapse bg-white text-sm">
                  <caption className="border-b border-line bg-ink-800/60 px-4 py-2.5 text-left text-xs font-bold uppercase tracking-[0.14em] text-subtle">
                    {a.type === "roundup" ? "Our picks at a glance" : "At a glance"}
                  </caption>
                  <thead>
                    <tr className="border-b border-line text-left">
                      <th className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-subtle">{a.type === "roundup" ? "Pick" : "Product"}</th>
                      <th className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-subtle">Score</th>
                      <th className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-subtle">Price</th>
                      <th className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-subtle">Best for</th>
                    </tr>
                  </thead>
                  <tbody>
                    {a.compareRows.map((row, ri) => (
                      <tr key={row.name} className={`border-b border-line/60 last:border-0 ${ri === 0 ? "bg-accent/5" : ""}`}>
                        <td className="px-4 py-3 font-semibold text-fg">
                          {ri === 0 && a.type === "roundup" && <span className="mr-1.5 inline-block rounded bg-accent px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">Top pick</span>}
                          {row.name}
                        </td>
                        <td className="px-4 py-3">
                          {typeof row.rating === "number" ? (
                            <span className="flex items-center gap-1.5">
                              <span className="flex items-center gap-0.5" aria-label={`${row.rating} out of 5`}>
                                {[1, 2, 3, 4, 5].map((i) => (
                                  <Star key={i} aria-hidden className={`size-3 ${i <= Math.round(row.rating!) ? "fill-accent text-accent" : "text-line-strong"}`} />
                                ))}
                              </span>
                              <span className="font-mono text-xs text-muted">{row.rating.toFixed(1)}</span>
                            </span>
                          ) : (
                            <span className="text-subtle">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-fg">{row.price}</td>
                        <td className="px-4 py-3 text-muted">{row.bestFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Mobile table of contents - the sidebar TOC is desktop-only */}
            <details className="mt-8 rounded-lg border border-line bg-ink-900 lg:hidden">
              <summary className="cursor-pointer px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-subtle transition hover:text-accent">
                In this article
              </summary>
              <ul className="space-y-1 border-t border-line px-5 py-4">
                {a.sections.slice(0, 8).map((s, i) => (
                  <li key={s.h}>
                    <a href={`#section-${i}`} className="block border-l-2 border-line py-2.5 pl-3 text-sm text-muted transition hover:border-accent hover:text-fg">
                      {s.h}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#faq" className="block border-l-2 border-line py-2.5 pl-3 text-sm text-muted transition hover:border-accent hover:text-fg">
                    FAQ
                  </a>
                </li>
              </ul>
            </details>

            {/* Body */}
            <div className="mt-10 space-y-10">
              {a.sections.map((s, i) => (
                <section key={s.h} id={`section-${i}`} className="scroll-mt-24">
                  <h2 className="font-display text-2xl font-bold tracking-tight">{s.h}</h2>
                  {s.paras.map((p, j) => (
                    <p
                      key={j}
                      className="mt-4 text-[1.05rem] leading-[1.75] text-fg/90"
                    >
                      <InlineText text={p} />
                    </p>
                  ))}
                  {s.list && s.list.length > 0 && (
                    <ul className="mt-5 space-y-2.5 border-l-2 border-accent/30 pl-5">
                      {s.list.map((li) => (
                        <li key={li.slice(0, 40)} className="leading-relaxed text-fg/90"><InlineText text={li} /></li>
                      ))}
                    </ul>
                  )}
                  {a.inlineImages?.[i] && (
                    <figure className="mt-7">
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-line">
                        <ResponsiveArt src={a.inlineImages[i]!} alt={`${s.h} - editorial illustration`} className="absolute inset-0 h-full w-full object-cover" sizes="(max-width: 1024px) 100vw, 720px" />
                      </div>
                      <figcaption className="mt-2 text-center text-xs uppercase tracking-wider text-subtle">{s.h}</figcaption>
                    </figure>
                  )}
                </section>
              ))}
            </div>

            {/* FAQ */}
            <div id="faq" className="mt-12 scroll-mt-24 rounded-lg border border-line bg-ink-800/60 p-6">
              <p className="flex items-center gap-2 font-display text-xl font-bold">
                <HelpCircle aria-hidden className="size-5 text-accent" /> Frequently asked questions
              </p>
              <div className="mt-5 space-y-5">
                {a.faq.map((f) => (
                  <div key={f.q}>
                    <p className="font-semibold text-fg">{f.q}</p>
                    <p className="mt-1.5 leading-relaxed text-muted"><InlineText text={f.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            {/* Verdict */}
            <div className="mt-8 border-l-4 border-accent bg-ink-800/60 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Our verdict</p>
              <p className="mt-2 font-display text-lg font-semibold leading-relaxed">{a.bottomLine}</p>
            </div>

            {relatedTools.length > 0 && (
              <div className="mt-10 rounded-lg border border-line bg-white p-6">
                <h2 className="font-display text-xl font-bold">Free tools for this topic</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {relatedTools.map((tool) => (
                    <Link key={tool.id} href={calculatorUrl(tool)} className="group flex items-center gap-3 rounded-lg border border-line p-4 transition hover:border-accent/50 hover:bg-accent/5">
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                        <ToolIcon icon={tool.icon} className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-fg transition group-hover:text-accent">{tool.title}</span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-subtle">{tool.formula}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Author bio - human trust signal */}
            <div className="mt-10 flex gap-4 rounded-lg border border-line bg-ink-800/40 p-6">
              <AuthorAvatar slug={author.slug} initials={author.initials} name={author.name} size={56} />
              <div>
                <p className="font-display text-base font-bold">
                  <Link href={`/authors/${author.slug}`} className="transition hover:text-accent">{author.name}</Link>
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">{author.role}</p>
                <p className="mt-1 text-xs text-subtle">{author.credentials}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{author.bio}</p>
              </div>
            </div>

            {/* Related */}
            {related.length > 0 && (
              <div className="mt-10">
                <h2 className="font-display text-xl font-bold">More in {topic?.name ?? "this topic"}</h2>
                <div className="mt-4 grid gap-3">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/blog/${r.slug}`}
                      className="group flex items-center justify-between gap-4 rounded-lg border border-line bg-ink-900 p-4 transition hover:border-accent/60"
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
          </article>

          {/* ===== Sidebar ===== */}
          <aside className="hidden lg:block">
            <div className="sticky top-20 space-y-8">
              {/* Table of contents */}
              <nav className="rounded-lg border border-line bg-ink-900 p-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-subtle">In this article</p>
                <ul className="mt-3 space-y-2">
                  {a.sections.slice(0, 8).map((s, i) => (
                    <li key={s.h}>
                      <a href={`#section-${i}`} className="block border-l-2 border-line py-2.5 pl-3 text-sm text-muted transition hover:border-accent hover:text-fg">
                        {s.h}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href="#faq" className="block border-l-2 border-line py-2.5 pl-3 text-sm text-muted transition hover:border-accent hover:text-fg">
                      FAQ
                    </a>
                  </li>
                </ul>
              </nav>

              <NewsletterBox />

              {/* Most read */}
              <div className="rounded-lg border border-line bg-ink-900 p-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-subtle">Latest articles</p>
                <div className="mt-4 space-y-4">
                  {mostRead.map((r, i) => (
                    <Link key={r.slug} href={`/blog/${r.slug}`} className="group flex gap-3">
                      <span className="font-display text-2xl font-bold text-line-strong">{i + 1}</span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-snug transition group-hover:text-accent line-clamp-2">{r.title}</p>
                        <p className="mt-1 text-xs text-subtle">{articleTypeLabels[r.type]}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Topic link */}
              {topic && (
                <Link href={`/topics/${a.topic}`} className="block rounded-lg border border-accent/30 bg-accent/5 p-5 transition hover:border-accent/60">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Coverage area</p>
                  <p className="mt-2 font-display text-base font-bold">{topic.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{topic.description}</p>
                </Link>
              )}
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
