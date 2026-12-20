import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { InfoPage } from "@/components/ui/info-page";
import { Badge } from "@/components/ui/badge";
import { getTopic } from "@/lib/editorial";
import { articlesByTopic, articleTypeLabels, formatArticleDate } from "@/lib/articles";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
  const { topic } = await params;
  const t = getTopic(topic);
  if (!t) return {};
  return {
    title: `${t.name} - Reviews, Guides & Comparisons`,
    description: t.description,
    alternates: { canonical: `/topics/${t.slug}` },
  };
}

export default async function TopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const t = getTopic(topic);
  if (!t) notFound();
  const items = articlesByTopic(t.slug);

  return (
    <InfoPage title={t.name} description={t.description}>
      <div className="not-prose mt-6">
        {items.length === 0 && (
          <p className="text-sm text-muted">Coverage of this topic is in progress - new articles are published daily.</p>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((a) => (
            <Link
              key={a.slug}
              href={`/blog/${a.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-ink-900/60 transition hover:border-accent/50"
            >
              <div className="relative aspect-[1200/630] w-full overflow-hidden border-b border-line">
                <Image src={`/img/articles/${a.slug}.svg`} alt={a.title} fill className="object-cover transition duration-300 group-hover:scale-[1.02]" unoptimized />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>{articleTypeLabels[a.type]}</Badge>
                  <span className="text-xs text-subtle">{formatArticleDate(a.publishedAt)} &middot; {a.readMin} min</span>
                </div>
                <h2 className="font-display text-base font-semibold leading-snug transition group-hover:text-accent">{a.title}</h2>
                <p className="text-sm text-muted line-clamp-2">{a.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-1 text-sm font-medium text-accent">
                  Read <ArrowRight aria-hidden className="size-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </InfoPage>
  );
}
