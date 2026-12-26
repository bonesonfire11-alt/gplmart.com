import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { TopicSlug } from "@/lib/editorial";

export type ArticleType = "guide" | "review" | "comparison" | "roundup" | "explainer" | "news";

export const articleTypeLabels: Record<ArticleType, string> = {
  guide: "How-To Guide",
  review: "Review",
  comparison: "Comparison",
  roundup: "Best Of",
  explainer: "Explainer",
  news: "News",
};

export interface ArticleSection {
  h: string;
  paras: string[];
  list?: string[];
}

export interface Article {
  slug: string;
  type: ArticleType;
  title: string;
  excerpt: string;
  keywords: string;
  topic: TopicSlug;
  /** ISO datetime - staggered publish times. */
  publishedAt: string;
  /** ISO datetime of the last editorial refresh - emitted as schema dateModified when present. */
  updatedAt?: string;
  /** Author persona slug from lib/authors.ts */
  author?: string;
  readMin: number;
  sections: ArticleSection[];
  faq: { q: string; a: string }[];
  bottomLine: string;
  /** Reviews/comparisons only. */
  rating?: number;
  pros?: string[];
  cons?: string[];
  /** At-a-glance comparison rows for reviews/comparisons/roundups - the PCMag-style table. */
  compareRows?: { name: string; price: string; rating?: number; bestFor: string }[];
  /** Key takeaways box - the skimmable answer summary near the article top. */
  takeaways?: string[];
  /** Generated photographic cover (falls back to the SVG when absent). Attached at load time. */
  coverImage?: string;
  /** Generated inline images keyed by the section index they follow. Attached at load time. */
  inlineImages?: Record<number, string>;
  /** True when the article covers a currently trending search topic. */
  trending?: boolean;
  /** Approximate search traffic label from Google Trends, e.g. "20K+". */
  trendTraffic?: string;
}

const articlesDir = path.join(process.cwd(), "content", "articles");

let cache: Article[] | null = null;

export function getArticles(): Article[] {
  if (cache) return cache;
  if (!fs.existsSync(articlesDir)) return [];
  const files = fs.readdirSync(articlesDir).filter((f) => f.endsWith(".json"));
  const out: Article[] = [];
  const imgDir = path.join(process.cwd(), "public", "img", "articles");
  const imgFiles = fs.existsSync(imgDir) ? new Set(fs.readdirSync(imgDir)) : new Set<string>();
  for (const f of files) {
    try {
      const data = JSON.parse(fs.readFileSync(path.join(articlesDir, f), "utf8")) as Article;
      if (data.slug && data.title && data.sections?.length) {
        if (!data.type) data.type = "guide";
        if (!data.publishedAt) data.publishedAt = `${(data as unknown as { date?: string }).date ?? "2026-01-21"}T09:00:00.000Z`;
        // Generated photographic covers/inline images win over the SVG fallback when present.
        if (imgFiles.has(`${data.slug}-cover.jpg`)) {
          data.coverImage = `/img/articles/${data.slug}-cover.jpg`;
        }
        const inline: Record<number, string> = {};
        for (const name of imgFiles) {
          const m = name.match(new RegExp(`^${data.slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}-inline-(\\d+)\\.jpg$`));
          if (m) inline[Number(m[1])] = `/img/articles/${name}`;
        }
        if (Object.keys(inline).length) data.inlineImages = inline;
        out.push(data);
      }
    } catch {
      // skip malformed files
    }
  }
  // Only show articles whose publish time has passed; newest first.
  const now = Date.now();
  cache = out
    .filter((a) => new Date(a.publishedAt).getTime() <= now + 60_000)
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
  return cache;
}

export function getArticle(slug: string): Article | undefined {
  return getArticles().find((a) => a.slug === slug);
}

export function articlesByTopic(topic: string): Article[] {
  return getArticles().filter((a) => a.topic === topic);
}

export function articlesByType(type: ArticleType): Article[] {
  return getArticles().filter((a) => a.type === type);
}

export function formatArticleDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

/** Freshness label for trending content, e.g. "3h ago" - signals currency to the reader. */
export function timeAgo(iso: string): string {
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60_000));
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
