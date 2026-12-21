import { NextResponse } from "next/server";
import { getArticles, articleTypeLabels } from "@/lib/articles";
import { getTopic } from "@/lib/editorial";

export const dynamic = "force-dynamic";

/**
 * Server-side article search - reads the content store directly, so results
 * are always fresh with zero index maintenance. Scored: title hits weigh most,
 * then keywords, then excerpt/section content.
 */
export function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q")?.trim().toLowerCase() ?? "";
  if (q.length < 2) return NextResponse.json({ results: [] });

  const terms = q.split(/\s+/).filter(Boolean);
  const results = getArticles()
    .map((a) => {
      const title = a.title.toLowerCase();
      const keys = (a.keywords ?? "").toLowerCase();
      const excerpt = a.excerpt.toLowerCase();
      const body = a.sections.map((s) => `${s.h} ${s.paras.join(" ")}`).join(" ").toLowerCase();
      let score = 0;
      for (const t of terms) {
        if (title.includes(t)) score += 10;
        if (keys.includes(t)) score += 5;
        if (excerpt.includes(t)) score += 3;
        if (body.includes(t)) score += 1;
      }
      if (title.includes(q)) score += 8;
      return { a, score };
    })
    .filter((r) => r.score > 0)
    .sort((x, y) => y.score - x.score)
    .slice(0, 12)
    .map(({ a }) => ({
      slug: a.slug,
      title: a.title,
      excerpt: a.excerpt,
      topic: getTopic(a.topic)?.name ?? a.topic,
      type: articleTypeLabels[a.type],
      coverImage: a.coverImage ?? `/img/articles/${a.slug}.svg`,
      readMin: a.readMin,
    }));

  return NextResponse.json({ results });
}
