import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { InfoPage, infoMetadata } from "@/components/ui/info-page";
import { Badge } from "@/components/ui/badge";
import { getArticles, articleTypeLabels, formatArticleDate } from "@/lib/articles";
import { getTopic } from "@/lib/editorial";

export const metadata = infoMetadata(
  "Articles - Software Reviews, AI Comparisons & Tech Guides",
  "In-depth articles on AI tools, software, hosting, VPNs, security, streaming and everyday tech - reviews, comparisons, guides and analysis for US and international readers.",
  "/blog",
);

export const dynamic = "force-dynamic";

export default function BlogHub() {
  const articles = getArticles();
  return (
    <InfoPage
      title="Articles & guides"
      description="In-depth articles across every category we cover - reviews, comparisons, ranked roundups, guides and analysis, published daily."
    >
      {articles.length === 0 && (
        <p className="not-prose mt-6 text-sm text-muted">New articles are being published - check back shortly.</p>
      )}
      <div className="not-prose mt-6 grid gap-5 sm:grid-cols-2">
        {articles.map((a) => {
          const topic = getTopic(a.topic);
          return (
            <Link
              key={a.slug}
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
                  <Badge className="border-accent/40 bg-accent/10 text-accent">{articleTypeLabels[a.type]}</Badge>
                  <Badge>{topic?.name ?? a.topic}</Badge>
                  <span className="text-xs text-subtle">
                    {formatArticleDate(a.publishedAt)}
                    {" "}&middot; {a.readMin} min read
                  </span>
                </div>
                <h2 className="font-display text-lg font-semibold leading-snug transition group-hover:text-accent">{a.title}</h2>
                <p className="text-sm text-muted line-clamp-2">{a.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-accent">
                  Read article <ArrowRight aria-hidden className="size-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </InfoPage>
  );
}
