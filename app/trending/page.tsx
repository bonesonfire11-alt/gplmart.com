import { TrendingUp } from "lucide-react";
import { InfoPage } from "@/components/ui/info-page";
import { infoMetadata } from "@/components/ui/info-page";
import { ArticleCard } from "@/components/articles/article-hub";
import { getArticles } from "@/lib/articles";

export const metadata = infoMetadata(
  "Trending Technology Stories - What the World Is Searching",
  "Live search trends from the US, Canada, UK and Australia - the technology stories behind them, analyzed by our editors.",
  "/trending",
);

export const dynamic = "force-dynamic";

export default function TrendingHub() {
  const items = getArticles().filter((a) => a.trending);

  return (
    <InfoPage
      title="Trending now"
      description="The technology stories behind what the world is searching right now - tracked across the US, Canada, UK and Australia, analyzed rather than aggregated."
    >
      <div className="not-prose mt-6">
        {items.length === 0 && (
          <p className="text-sm text-muted">
            Our editors pick up new trending technology stories several times a day - check back soon.
          </p>
        )}
        {items.length > 0 && (
          <>
            <div className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
              <TrendingUp aria-hidden className="size-3.5 text-accent" />
              {items.length} trending {items.length === 1 ? "story" : "stories"} under analysis
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {items.map((a) => (
                <ArticleCard key={a.slug} a={a} />
              ))}
            </div>
          </>
        )}
      </div>
    </InfoPage>
  );
}
