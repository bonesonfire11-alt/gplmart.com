import { InfoPage, infoMetadata } from "@/components/ui/info-page";
import { ArticleCard } from "@/components/articles/article-hub";
import { getArticles } from "@/lib/articles";

export const metadata = infoMetadata(
  "Articles - Software Reviews, Open Source Alternatives & Tech Guides",
  "In-depth articles on software, AI tools, open-source alternatives, hosting, security and everyday tech - reviews, comparisons, guides and analysis published daily.",
  "/blog",
);

export const dynamic = "force-dynamic";

export default function BlogHub() {
  const articles = getArticles();
  return (
    <InfoPage
      title="Articles & guides"
      description="Every piece we've published - reviews, comparisons, ranked roundups, guides and analysis. New articles every day."
    >
      {articles.length === 0 && (
        <p className="not-prose mt-6 text-sm text-muted">New articles are being published - check back shortly.</p>
      )}
      <div className="not-prose mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <ArticleCard key={a.slug} a={a} />
        ))}
      </div>
    </InfoPage>
  );
}
