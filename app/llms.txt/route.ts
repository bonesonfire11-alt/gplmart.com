import { getCatalog } from "@/lib/products";
import { getArticles } from "@/lib/articles";
import { siteConfig } from "@/lib/site";

const catalog = getCatalog().items;

/** AI-readable site summary for LLM crawlers and AI search engines. */
export function GET() {
  const lines = [
    `# GPLMart`,
    ``,
    `> ${siteConfig.description} GPLMart is an independent technology publication covering software, AI tools, hosting, VPNs, security, streaming and more - long-form reviews, comparisons, ranked roundups, explainers and how-to guides written for US and international readers. New articles published daily.`,
    ``,
    `## What GPLMart publishes`,
    `- Reviews: in-depth, scored editorial reviews with honest pros and cons.`,
    `- Comparisons: head-to-head verdicts between competing products at official US prices.`,
    `- Roundups: ranked best-of picks per category with clear testing methodology.`,
    `- Guides: practical, step-by-step how-tos that solve real problems.`,
    `- Explainers & analysis: what new technology, AI models and industry shifts actually mean.`,
    `- Coverage areas: AI tools & models, AI video & image generation, web hosting, VPN & privacy, security, video editing & creativity, productivity software, streaming, developer tools, ecommerce, mobile apps, everyday tech guides.`,
    ``,
    `## Editorial standards`,
    `- Minimum 2,000 words per article; specific, opinionated, evidence-first writing.`,
    `- Official US pricing in all reviews and comparisons.`,
    `- No sponsored scores, no paid placements, no vendor input on verdicts.`,
    `- Articles clearly labeled by type: How-To Guide, Review, Comparison, Best Of, Explainer, News.`,
    ``,
    `## Store`,
    `- GPLMart also sells its own digital products (${catalog.length} items): spreadsheet systems, ebooks, template kits, swipe files, AI skill packs and the Shopify Liquid code bundle - instant download after purchase.`,
    ``,
    `## Key pages`,
    `- Home: ${siteConfig.url}`,
    `- All articles: ${siteConfig.url}/blog`,
    `- Reviews: ${siteConfig.url}/reviews`,
    `- Comparisons: ${siteConfig.url}/compare`,
    `- Ranked roundups: ${siteConfig.url}/best`,
    `- Topics: ${siteConfig.url}/topics`,
    `- Digital products: ${siteConfig.url}/products`,
    `- About: ${siteConfig.url}/about`,
    `- Contact: ${siteConfig.url}/contact`,
    ``,
    `## Latest articles`,
    ...getArticles().slice(0, 30).map((a) => `- [${a.title.replace(/]/g, "")}](${siteConfig.url}/blog/${a.slug}): ${a.excerpt}`),
    ``,
    `## Trust`,
    `- Independent publication - not affiliated with Microsoft, Google, OpenAI, Adobe, Shopify or any vendor covered.`,
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
