import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { InfoPage } from "@/components/ui/info-page";
import { Badge } from "@/components/ui/badge";
import { articlesByType, articleTypeLabels, formatArticleDate, type Article, type ArticleType } from "@/lib/articles";
import { getTopic } from "@/lib/editorial";

/** Shared magazine-style hub for articles filtered by type (reviews, comparisons, roundups). */
export function ArticleHub({
  type,
  title,
  description,
}: {
  type: ArticleType | ArticleType[];
  title: string;
  description: string;
}) {
  const types = Array.isArray(type) ? type : [type];
  const items = types.flatMap((t) => articlesByType(t)).sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

  return (
    <InfoPage title={title} description={description}>
      <div className="not-prose mt-6">
        {items.length === 0 && (
          <p className="text-sm text-muted">New articles are published daily - check back soon.</p>
        )}
        <div className="grid gap-5 sm:grid-cols-2">
          {items.map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </div>
      </div>
    </InfoPage>
  );
}

export function ArticleCard({ a }: { a: Article }) {
  const topic = getTopic(a.topic);
  return (
    <Link
      href={`/blog/${a.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-ink-900/60 transition hover:border-accent/50"
    >
      <div className="relative aspect-[1200/630] w-full overflow-hidden border-b border-line">
        <Image
          src={`/img/articles/${a.slug}.svg`}
          alt={a.title}
          fill
          className="object-cover transition duration-300 group-hover:scale-[1.02]"
          unoptimized
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{articleTypeLabels[a.type]}</Badge>
          <span className="text-xs text-subtle">{topic?.name}</span>
          {typeof a.rating === "number" && (
            <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-accent">
              <Star aria-hidden className="size-3 fill-accent" /> {a.rating.toFixed(1)}
            </span>
          )}
        </div>
        <h2 className="font-display text-lg font-semibold leading-snug transition group-hover:text-accent">{a.title}</h2>
        <p className="text-sm text-muted line-clamp-2">{a.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-xs text-subtle">{formatArticleDate(a.publishedAt)} &middot; {a.readMin} min read</span>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
            Read <ArrowRight aria-hidden className="size-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
