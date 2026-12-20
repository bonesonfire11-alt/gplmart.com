import { ArticleHub } from "@/components/articles/article-hub";
import { infoMetadata } from "@/components/ui/info-page";

export const metadata = infoMetadata(
  "Best Software & Tools - Ranked Roundups",
  "Ranked best-of roundups across every category we cover - how we chose, why each pick ranks where it does, and who it's best for.",
  "/best",
);

export const dynamic = "force-dynamic";

export default function BestHub() {
  return (
    <ArticleHub
      type="roundup"
      title="Ranked roundups"
      description="The best tools in every category, ranked - with our testing methodology, honest trade-offs, and a clear best-for verdict on every pick."
    />
  );
}
