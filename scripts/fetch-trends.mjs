/**
 * Google Trends fetcher - pulls current trending searches (US, CA, GB, AU),
 * filters for technology/software/AI/business relevance via Gemini, and injects
 * the best ones into content/article-plan.json as priority:"trending" seeds.
 *
 * The generator then picks one trending seed per run (they are time-sensitive)
 * and writes it as a news-analysis article flagged trending:true, which the
 * homepage "Trending Now" section surfaces.
 *
 * Env: GEMINI_API_KEY(S). Safe to run repeatedly - dedupes against the plan
 * and existing articles. Max 4 new trending seeds per run, 12 pending cap.
 */
import fs from "node:fs";

const PLAN_PATH = "content/article-plan.json";
const ARTICLES_DIR = "content/articles";
const GEOS = ["US", "CA", "GB", "AU"];
const MAX_PER_RUN = 4;
const MAX_PENDING_TRENDING = 12;
const API_KEYS = (process.env.GEMINI_API_KEYS || process.env.GEMINI_API_KEY || "")
  .split(",").map((k) => k.trim()).filter(Boolean);
let keyIdx = 0;
const nextKey = () => API_KEYS[keyIdx++ % API_KEYS.length];

const TECH_HINTS =
  /\b(ai|chatgpt|openai|gemini|claude|copilot|perplexity|midjourney|sora|anthropic|google|microsoft|apple|samsung|meta|amazon|nvidia|intel|amd|tesla|spacex|twitter|tiktok|instagram|youtube|netflix|spotify|disney|hbo|prime video|hulu|android|iphone|ios|ipad|macbook|windows|linux|chrome|firefox|safari|pixel|galaxy|playstation|xbox|nintendo|steam|app store|play store|software|app|apps|outage|hack|breach|data leak|cybersecurity|malware|ransomware|vpn|password|cloud|chip|gpu|cpu|processor|laptop|computer|tablet|smartphone|smartwatch|earbuds|headphones|robot|robotics|drone|self.?driving|nasa|starlink|satellite|internet|broadband|wifi|5g|6g|crypto|bitcoin|ethereum|blockchain|gaming|esports|streamer|twitch|quantum|semiconductor|tsmc|oracle|salesforce|adobe|shopify|tech|technology|digital|algorithm|machine learning|deep learning|llm|chatbot|alexa|siri|smart home)\b/i;

const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 80);

async function fetchGeo(geo) {
  const res = await fetch(`https://trends.google.com/trending/rss?geo=${geo}&hours=4`, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; GPLMart/1.0)" },
  });
  if (!res.ok) return [];
  const xml = await res.text();
  const items = [];
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const block = m[1];
    const title = (block.match(/<title>([\s\S]*?)<\/title>/) || [])[1]?.trim();
    const traffic = (block.match(/<ht:approx_traffic>([\s\S]*?)<\/ht:approx_traffic>/) || [])[1]?.trim() || "";
    const decode = (s) =>
      s.replace(/<!\[CDATA\[|\]\]>/g, "").replace(/&apos;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
    const news = [...block.matchAll(/<ht:news_item_title>([\s\S]*?)<\/ht:news_item_title>/g)]
      .map((n) => decode(n[1])).slice(0, 3);
    const urls = [...block.matchAll(/<ht:news_item_url>([\s\S]*?)<\/ht:news_item_url>/g)]
      .map((n) => decode(n[1])).slice(0, 3);
    if (title) items.push({ title, traffic, news, urls, geo });
  }
  return items;
}

async function classifyBatch(trends) {
  const list = trends
    .map((t, i) => `${i + 1}. "${t.title}" (traffic ${t.traffic || "?"}) - news: ${t.news.join(" | ") || "none"}`)
    .join("\n");
  const prompt = `You are the tech editor of a software-buyer publication. Below are trending Google searches from the last hours in the US, Canada, UK and Australia.

${list}

Pick ONLY trends relevant to our readers: technology, software, AI, apps, streaming services, gaming platforms, cybersecurity, tech companies, gadgets, space/science tech, or digital culture. Skip sports, celebrities, politics, weather, tv episodes and tragedy news unless there is a clear technology angle.

For each selected trend return:
- "idx": the item number
- "slug": lowercase-hyphenated article slug starting with a strong keyword (max 70 chars, no year)
- "title": engaging article headline for intelligent readers - specific, no clickbait, no "you won't believe"
- "angle": 2-3 sentences of coverage instructions: what happened, what context readers need, what analysis to provide. Instruct analysis not news-stenography.
- "topic": exactly one of: ai-tools, ai-video, vpn-privacy, security, video-creativity, office-productivity, streaming-entertainment, developer-tools, ecommerce-business, hosting-web, mobile-apps, tech-guides, open-source, future

Return JSON: {"selected": [...]}. Select at most ${MAX_PER_RUN} trends, the most newsworthy tech ones first. If none fit, return {"selected": []}.`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${nextKey()}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 4000, responseMimeType: "application/json" },
      }),
    },
  );
  if (!res.ok) throw new Error(`classify ${res.status}`);
  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
  return JSON.parse(text);
}

async function main() {
  if (!API_KEYS.length) {
    console.log("GEMINI_API_KEY(S) not set - skipping trend fetch.");
    return;
  }
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  const pendingTrending = plan.filter((p) => p.status === "pending" && p.priority === "trending").length;
  if (pendingTrending >= MAX_PENDING_TRENDING) {
    console.log(`${pendingTrending} trending seeds already pending - skipping.`);
    return;
  }

  const all = (await Promise.all(GEOS.map(fetchGeo))).flat();
  const seen = new Set();
  const unique = [];
  for (const item of all) {
    const key = item.title.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(item);
  }
  console.log(`${unique.length} unique trends across ${GEOS.join("/")}`);

  // Cheap keyword prefilter before spending an LLM call; fall back to the raw pool.
  const candidates = unique.filter((t) => TECH_HINTS.test(t.title) || TECH_HINTS.test(t.news.join(" ")));
  const pool = (candidates.length ? candidates : unique).slice(0, 30);

  // Dedupe against plan + existing articles.
  const existingSlugs = new Set(plan.map((p) => p.slug));
  for (const f of fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"))) {
    existingSlugs.add(f.replace(/\.json$/, ""));
  }

  let selected = [];
  try {
    const result = await classifyBatch(pool);
    selected = result.selected || [];
  } catch (e) {
    console.log("classification failed:", e.message);
    return;
  }

  const STOP = new Set(["the","a","an","of","in","on","for","to","and","is","are","what","how","why","vs","new"]);
  const sig = (slug) => slug.split("-").filter((w) => w.length > 2 && !STOP.has(w));
  const tooSimilar = (slug) => {
    const a = sig(slug);
    for (const existing of existingSlugs) {
      const b = sig(existing);
      const overlap = a.filter((w) => b.includes(w)).length;
      // 3+ shared significant tokens means same story, different phrasing.
      if (overlap >= 3 && overlap / Math.max(a.length, 1) >= 0.5) return existing;
    }
    return null;
  };

  let added = 0;
  for (const sel of selected.slice(0, MAX_PER_RUN)) {
    const trend = pool[(sel.idx || 0) - 1];
    if (!trend) continue;
    const slug = slugify(sel.slug || sel.title || trend.title);
    if (!slug || existingSlugs.has(slug)) continue;
    const dupe = tooSimilar(slug);
    if (dupe) {
      console.log("  skip near-duplicate: " + slug + " ~= " + dupe);
      continue;
    }
    plan.push({
      slug,
      topic: sel.topic || "tech-guides",
      type: "news",
      seed: sel.title || trend.title,
      angle: `${sel.angle || ""}

TREND CONTEXT: this is a trending search right now (${trend.traffic || "significant"} searches, trending in ${trend.geo} and possibly other countries). Reference coverage angles: ${trend.news.join(" | ") || "general coverage"}. Frame the article as timeless analysis of the development - do not use today/yesterday date-stamps.`,
      status: "pending",
      priority: "trending",
      traffic: trend.traffic,
      trending: true,
      sourceUrls: (trend.urls || []).slice(0, 3),
    });
    existingSlugs.add(slug);
    added++;
    console.log(`+ trending seed: ${slug} [${sel.topic}] (${trend.traffic})`);
  }

  if (added) fs.writeFileSync(PLAN_PATH, JSON.stringify(plan, null, 2));
  console.log(`done: ${added} trending seeds added, ${plan.filter((p) => p.status === "pending").length} total pending`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
