import Link from "next/link";
import { ArrowRight, FolderOpen } from "lucide-react";
import { InfoPage, infoMetadata } from "@/components/ui/info-page";
import { topics } from "@/lib/editorial";
import { reviews } from "@/lib/reviews";
import { comparisons } from "@/lib/compare";
import { roundups } from "@/lib/roundups";

export const metadata = infoMetadata(
  "Topics - Software Categories We Cover",
  "Browse reviews, comparisons and roundups by category - AI tools, VPNs, security, video editing, productivity, streaming and more.",
  "/topics",
);

export default function TopicsHub() {
  return (
    <InfoPage
      title="What we cover"
      description="Every category of software we test - pick a topic for reviews, comparisons and ranked roundups."
    >
      <div className="not-prose mt-6 grid gap-4 sm:grid-cols-2">
        {topics.map((t) => {
          const count =
            reviews.filter((r) => r.topic === t.slug).length +
            comparisons.filter((c) => c.topic === t.slug).length +
            roundups.filter((r) => r.topic === t.slug).length;
          return (
            <Link
              key={t.slug}
              href={`/topics/${t.slug}`}
              className="group flex flex-col gap-2 rounded-2xl border border-line bg-ink-900/60 p-6 transition hover:border-accent/50"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                  <FolderOpen aria-hidden className="size-5" />
                </span>
                <ArrowRight aria-hidden className="size-5 text-subtle transition group-hover:translate-x-1 group-hover:text-accent" />
              </div>
              <h2 className="font-display text-lg font-semibold transition group-hover:text-accent">{t.name}</h2>
              <p className="text-sm text-muted">{t.description}</p>
              <p className="text-xs text-subtle">{count} {count === 1 ? "article" : "articles"}</p>
            </Link>
          );
        })}
      </div>
    </InfoPage>
  );
}
