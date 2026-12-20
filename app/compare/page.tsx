import { ArticleHub } from "@/components/articles/article-hub";
import { infoMetadata } from "@/components/ui/info-page";

export const metadata = infoMetadata(
  "Head-to-Head Comparisons - Which Tool Wins",
  "Software and AI tools compared head-to-head: pricing, features, real-world use - with a clear verdict for every type of user.",
  "/compare",
);

export const dynamic = "force-dynamic";

export default function CompareHub() {
  return (
    <ArticleHub
      type="comparison"
      title="Comparisons"
      description="Head-to-head verdicts between competing tools - pricing, features and real-world use, with a clear winner for every type of user."
    />
  );
}
