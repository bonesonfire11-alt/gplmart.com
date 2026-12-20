import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Medal, Scale, Star } from "lucide-react";
import { InfoPage } from "@/components/ui/info-page";
import { Badge } from "@/components/ui/badge";
import { topics, getTopic } from "@/lib/editorial";
import { reviews } from "@/lib/reviews";
import { comparisons } from "@/lib/compare";
import { roundups } from "@/lib/roundups";

export function generateStaticParams() {
  return topics.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
  const { topic } = await params;
  const t = getTopic(topic);
  if (!t) return {};
  return {
    title: `${t.name} - Reviews, Comparisons & Rankings`,
    description: t.description,
    alternates: { canonical: `/topics/${t.slug}` },
  };
}

export default async function TopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const t = getTopic(topic);
  if (!t) notFound();

  const topicReviews = reviews.filter((r) => r.topic === t.slug);
  const topicComparisons = comparisons.filter((c) => c.topic === t.slug);
  const topicRoundups = roundups.filter((r) => r.topic === t.slug);

  const sections = [
    {
      label: "Reviews",
      icon: <Star aria-hidden className="size-3.5" />,
      items: topicReviews.map((r) => ({ href: `/reviews/${r.slug}`, title: r.title, excerpt: r.excerpt })),
    },
    {
      label: "Comparisons",
      icon: <Scale aria-hidden className="size-3.5" />,
      items: topicComparisons.map((c) => ({ href: `/compare/${c.slug}`, title: c.title, excerpt: c.excerpt })),
    },
    {
      label: "Ranked roundups",
      icon: <Medal aria-hidden className="size-3.5" />,
      items: topicRoundups.map((r) => ({ href: `/best/${r.slug}`, title: r.title, excerpt: r.excerpt })),
    },
  ].filter((s) => s.items.length > 0);

  return (
    <InfoPage title={t.name} description={t.description}>
      <div className="not-prose mt-6 space-y-10">
        {sections.length === 0 && (
          <p className="text-sm text-muted">Coverage of this topic is in progress - check back soon.</p>
        )}
        {sections.map((section) => (
          <section key={section.label}>
            <h2 className="font-display text-xl font-semibold">{section.label}</h2>
            <div className="mt-4 grid gap-3">
              {section.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-ink-900/60 p-5 transition hover:border-accent/50"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge>{section.label.slice(0, -1)}</Badge>
                    </div>
                    <p className="mt-1.5 font-display text-base font-semibold transition group-hover:text-accent">{item.title}</p>
                    <p className="mt-0.5 text-sm text-muted line-clamp-2">{item.excerpt}</p>
                  </div>
                  <ArrowRight aria-hidden className="size-5 shrink-0 text-subtle transition group-hover:translate-x-1 group-hover:text-accent" />
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </InfoPage>
  );
}
