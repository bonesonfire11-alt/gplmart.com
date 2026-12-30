import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InfoPage } from "@/components/ui/info-page";
import { ArticleCard } from "@/components/articles/article-hub";
import { getTopic } from "@/lib/editorial";
import { articlesByTopic } from "@/lib/articles";

export const revalidate = 3600;

export async function generateStaticParams() {
  return [];
}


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
        <div className="grid gap-6 sm:grid-cols-2">
          {items.map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </div>
      </div>
    </InfoPage>
  );
}
