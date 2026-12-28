import { ResponsiveArt } from "@/components/ui/responsive-art";
import Link from "next/link";
import { Star } from "lucide-react";
import { InfoPage } from "@/components/ui/info-page";
import { articlesByType, articleTypeLabels, formatArticleDate, type Article, type ArticleType } from "@/lib/articles";
import { getTopic } from "@/lib/editorial";
import { getAuthor } from "@/lib/authors";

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
        <div className="grid gap-6 sm:grid-cols-2">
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
  const author = getAuthor(a.author);
  return (
    <Link href={`/blog/${a.slug}`} aria-label={a.title} className="group flex flex-col">
      <div className="relative aspect-[1200/630] w-full overflow-hidden rounded-md border border-line">
        <ResponsiveArt
          src={a.coverImage ?? `/img/articles/${a.slug}.svg`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
        />
      </div>
      <div className="mt-3 flex flex-1 flex-col">
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-accent">{articleTypeLabels[a.type]}</span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
            <span className="size-2 rounded-full" style={{ backgroundColor: topic?.color ?? "#7a756a" }} />
            {topic?.name}
          </span>
          {typeof a.rating === "number" && (
            <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-white">
              <Star aria-hidden className="size-3 fill-white" /> {a.rating.toFixed(1)}
            </span>
          )}
        </div>
        <h2 className="mt-1.5 font-display text-lg font-bold leading-snug transition group-hover:text-accent">{a.title}</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted line-clamp-2">{a.excerpt}</p>
        <p className="mt-auto pt-2.5 text-xs text-subtle">
          By <span className="font-semibold text-fg">{author.name}</span> &middot; {formatArticleDate(a.publishedAt)} &middot; {a.readMin} min
        </p>
      </div>
    </Link>
  );
}
