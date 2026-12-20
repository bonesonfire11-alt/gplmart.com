import { ArticleHub } from "@/components/articles/article-hub";
import { infoMetadata } from "@/components/ui/info-page";

export const metadata = infoMetadata(
  "Software & AI Tool Reviews - Tested, Scored, Honest",
  "In-depth editorial reviews of software, AI tools, VPNs, hosting and more - scored against the same standard with honest pros and cons.",
  "/reviews",
);

export const dynamic = "force-dynamic";

export default function ReviewsHub() {
  return (
    <ArticleHub
      type="review"
      title="Reviews"
      description="Every product scored the same way: real usage, official US pricing, honest weaknesses. No sponsored scores, ever."
    />
  );
}
