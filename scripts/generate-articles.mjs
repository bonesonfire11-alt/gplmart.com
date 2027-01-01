/**
 * Article generator - produces long-form informational articles via Gemini.
 *
 * Reads content/article-plan.json, picks N pending articles round-robin across topics,
 * generates each with type-aware prompts (guide/review/comparison/roundup/explainer/news),
 * validates quality, writes content/articles/<slug>.json + public/img/articles/<slug>.svg.
 *
 * Publish times are staggered: each article in a run gets publishedAt ~75 minutes apart
 * starting from now, so the feed looks naturally spaced.
 *
 * Env:
 *   GEMINI_API_KEY / GEMINI_API_KEYS - comma-separated keys, rotated per call
 *   GEMINI_MODEL     - default gemini-3.5-flash
 *   ARTICLES_PER_RUN - default 2
 *   MAX_ARTICLES_PER_DAY - optional UTC-day cap across scheduled batches
 */
import fs from "node:fs";
import path from "node:path";

const API_KEYS = (process.env.GEMINI_API_KEYS || process.env.GEMINI_API_KEY || "")
  .split(",").map((k) => k.trim()).filter(Boolean);
let keyIdx = 0;
const nextKey = () => API_KEYS[keyIdx++ % API_KEYS.length];
const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash";
const FALLBACK_MODEL = process.env.GEMINI_FALLBACK_MODEL || "gemini-3.1-flash-lite";
const PER_RUN = Number(process.env.ARTICLES_PER_RUN || 2);
const MAX_PER_DAY = Number(process.env.MAX_ARTICLES_PER_DAY || 0);

const PLAN_PATH = "content/article-plan.json";
const OUT_DIR = "content/articles";
const IMG_DIR = "public/img/articles";

const TOPIC_COLORS = {
  "open-source": ["#16a34a", "#14532d"],
  "ai-tools": ["#7c3aed", "#4c1d95"],
  "ai-video": ["#db2777", "#831843"],
  "hosting-web": ["#0891b2", "#164e63"],
  "vpn-privacy": ["#2563eb", "#1e3a8a"],
  security: ["#059669", "#064e3b"],
  "video-creativity": ["#ea580c", "#7c2d12"],
  "office-productivity": ["#0d9488", "#134e4a"],
  "streaming-entertainment": ["#dc2626", "#7f1d1d"],
  "developer-tools": ["#4f46e5", "#312e81"],
  "ecommerce-business": ["#d97706", "#78350f"],
  "mobile-apps": ["#65a30d", "#3f6212"],
  "tech-guides": ["#c2410c", "#7c2d12"],
  future: ["#9333ea", "#581c87"],
};
const TOPIC_LABELS = {
  "open-source": "Open Source",
  "ai-tools": "AI Tools",
  "ai-video": "AI Video & Image",
  "hosting-web": "Hosting & Websites",
  "vpn-privacy": "VPN & Privacy",
  security: "Security",
  "video-creativity": "Video & Creativity",
  "office-productivity": "Software & Productivity",
  "streaming-entertainment": "Streaming",
  "developer-tools": "Developer Tools",
  "ecommerce-business": "E-commerce",
  "mobile-apps": "Mobile & Apps",
  "tech-guides": "Tech Guides",
  future: "The Future",
};

async function llmOnce(prompt, key, { maxTokens = 24000, model = MODEL } = {}) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.85, maxOutputTokens: maxTokens, responseMimeType: "application/json" },
      }),
    },
  );
  if (!res.ok) {
    const body = await res.text();
    const err = new Error(`LLM ${res.status}: ${body.slice(0, 300)}`);
    err.status = res.status;
    throw err;
  }
  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
}

async function llm(prompt, opts = {}) {
  let lastErr;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await llmOnce(prompt, nextKey(), opts);
    } catch (e) {
      lastErr = e;
      if (![429, 500, 502, 503, 504].includes(e.status)) throw e;
      await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
    }
  }
  if (lastErr && (lastErr.status === 503 || lastErr.status === 429)) {
    return await llmOnce(prompt, nextKey(), { ...opts, model: FALLBACK_MODEL });
  }
  throw lastErr;
}

function escapeXml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function wrapTitle(title, maxChars = 24) {
  const words = title.split(" ");
  const lines = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > maxChars) {
      if (cur) lines.push(cur);
      cur = w;
    } else {
      cur = (cur + " " + w).trim();
    }
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 4);
}

// Roboto Condensed 700 embedded so cover typography matches the site exactly,
// even when the SVG is rendered as an <img> (no web font access otherwise).
let rc700b64 = null;
function robotoCondensedB64() {
  if (rc700b64) return rc700b64;
  try {
    rc700b64 = fs.readFileSync(path.join("scripts", "assets", "roboto-condensed-700.woff2")).toString("base64");
  } catch {
    rc700b64 = "";
  }
  return rc700b64;
}

function makeCover(title, topic, typeLabel) {
  const [c1, c2] = TOPIC_COLORS[topic] || ["#4f46e5", "#312e81"];
  const label = (TOPIC_LABELS[topic] || "Guide") + (typeLabel ? " / " + typeLabel : "");
  const lines = wrapTitle(title, 24);
  const lineHeight = lines.length > 2 ? 68 : 80;
  const blockH = lines.length * lineHeight;
  const startY = 315 - blockH / 2 + lineHeight * 0.75;
  const tspans = lines
    .map((ln, i) => `<tspan x="80" y="${startY + i * lineHeight}">${escapeXml(ln)}</tspan>`)
    .join("");
  const fontB64 = robotoCondensedB64();
  const fontFace = fontB64
    ? `@font-face{font-family:'RC';src:url(data:font/woff2;base64,${fontB64}) format('woff2');font-weight:700;}`
    : "";
  const ff = fontB64 ? "RC, 'Arial Narrow', sans-serif" : "Arial, Helvetica, sans-serif";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c2}"/>
    </linearGradient>
    <style>${fontFace}</style>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1050" cy="-80" r="340" fill="rgba(255,255,255,0.07)"/>
  <circle cx="1150" cy="120" r="180" fill="rgba(255,255,255,0.06)"/>
  <circle cx="-60" cy="640" r="260" fill="rgba(0,0,0,0.08)"/>
  <rect x="80" y="72" width="${Math.min(44 + label.length * 11.5, 560)}" height="40" rx="20" fill="rgba(255,255,255,0.16)"/>
  <text x="102" y="99" font-family="${ff}" font-size="20" font-weight="bold" letter-spacing="3" fill="#ffffff">${escapeXml(label.toUpperCase().slice(0, 44))}</text>
  <text font-family="${ff}" font-size="66" font-weight="bold" letter-spacing="0.5" fill="#ffffff" style="text-shadow:0 2px 12px rgba(0,0,0,0.18)">${tspans}</text>
  <rect x="80" y="540" width="64" height="6" fill="#ffffff" opacity="0.9"/>
  <text x="80" y="588" font-family="${ff}" font-size="21" font-weight="bold" letter-spacing="6" fill="rgba(255,255,255,0.75)">GPLMART</text>
</svg>`;
}

const BANNED_PHRASES = [
  "in today's fast-paced world", "delve into", "game-changer", "game changer", "unlock the power",
  "navigate the landscape", "in the digital age", "ever-evolving", "look no further", "dive in",
  "furthermore", "moreover", "in conclusion", "it's worth noting", "when it comes to", "at the end of the day",
];

function wordOverlapProblems(text, sources) {
  if (!sources) return [];
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  const srcWords = norm(sources).split(" ");
  const artWords = norm(text).split(" ");
  const N = 10;
  const srcGrams = new Set();
  for (let i = 0; i + N <= srcWords.length; i++) srcGrams.add(srcWords.slice(i, i + N).join(" "));
  for (let i = 0; i + N <= artWords.length; i++) {
    if (srcGrams.has(artWords.slice(i, i + N).join(" "))) {
      return ["plagiarism: 10+ word verbatim overlap with source material"];
    }
  }
  return [];
}

function validateArticle(data, item, sources = "") {
  const problems = [];
  if (!data.title || data.title.length < 20) problems.push("title missing/short");
  if (!data.excerpt || data.excerpt.length < 80) problems.push("excerpt missing/short");
  if (!Array.isArray(data.sections) || data.sections.length < 5) problems.push("need >=5 sections");
  else {
    const words = data.sections.reduce(
      (acc, s) => acc + (s.paras || []).join(" ").split(/\s+/).length + (s.list || []).join(" ").split(/\s+/).length + (s.h || "").split(/\s+/).length,
      0,
    );
    if (words < 1600) problems.push(`too short (${words} body words - need 1600+)`);
    data._words = words;
    for (const s of data.sections) {
      if (!s.h || !Array.isArray(s.paras) || s.paras.length === 0) problems.push("section missing h/paras");
    }
  }
  if (!Array.isArray(data.faq) || data.faq.length < 3) problems.push("need >=3 faq");
  if (!Array.isArray(data.takeaways) || data.takeaways.length < 3) problems.push("need >=3 takeaways");
  if (!data.bottomLine || data.bottomLine.length < 60) problems.push("bottomLine missing/short");
  if (item.type === "review") {
    if (typeof data.rating !== "number" || data.rating < 1 || data.rating > 5) problems.push("review needs numeric rating 1-5");
    if (!Array.isArray(data.pros) || data.pros.length < 4) problems.push("review needs >=4 pros");
    if (!Array.isArray(data.cons) || data.cons.length < 3) problems.push("review needs >=3 cons");
  }
  if (item.type === "comparison") {
    if (!Array.isArray(data.pros) || data.pros.length < 3) problems.push("comparison needs pros list");
    if (!Array.isArray(data.cons) || data.cons.length < 3) problems.push("comparison needs cons list");
  }
  const allText = JSON.stringify(data).toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    if (allText.includes(phrase)) problems.push(`banned cliche: "${phrase}"`);
  }
  problems.push(...wordOverlapProblems(allText, sources));
  return problems;
}

const AUTHORS = [
  { slug: "marcus-reed", topics: ["office-productivity", "security", "vpn-privacy", "hosting-web", "developer-tools", "tech-guides"] },
  { slug: "elena-vargas", topics: ["ai-tools", "ai-video", "video-creativity", "mobile-apps", "future"] },
  { slug: "david-okenfor", topics: ["open-source"] },
  { slug: "priya-nandakumar", topics: ["ecommerce-business"] },
];
function authorFor(topic) {
  const match = AUTHORS.find((a) => a.topics.includes(topic));
  return (match || AUTHORS[0]).slug;
}

const TYPE_INSTRUCTIONS = {
  guide: `TYPE: How-To Guide. Teach the reader to accomplish something specific, step by step. Structure around the process: what you need, the steps in order, common mistakes, troubleshooting. Every claim should be actionable.`,
  review: `TYPE: Product Review. This is a full editorial review. REQUIRED extra JSON fields: "rating" (number 1-5, be honest - not everything is 4.5), "pros" (5-6 specific strengths), "cons" (4-5 honest weaknesses). Structure: what it is, what using it is actually like, the standout features, the honest weaknesses, pricing analysis at official US prices, who should buy it, who should skip it. ALSO REQUIRED: "compareRows" - the reviewed product plus its 2-3 main alternatives, each as {"name", "price" (concise, e.g. "$12/mo" or "$59/yr"), "rating" (number 1-5, your honest assessment), "bestFor" (2-5 word phrase)}.`,
  comparison: `TYPE: Head-to-Head Comparison. Compare the products honestly and declare winners per category. REQUIRED extra JSON fields: "pros" (4-5 strengths of the FIRST/left product or winner), "cons" (4-5 weaknesses of the first product or trade-offs). Structure: quick verdict, pricing compared at official US prices, feature-by-feature analysis, where each wins, final verdict per user type. ALSO REQUIRED: "compareRows" - every product compared (2-4), each as {"name", "price" (concise), "rating" (number 1-5), "bestFor" (2-5 word phrase)}.`,
  roundup: `TYPE: Ranked Roundup ("best of" list). Rank 5-7 options with clear positions. Structure: how we tested/chose, then one section per pick covering why it ranks where it does, its pricing, and who it's best for. Be opinionated - ranked lists require real positions. ALSO REQUIRED: "compareRows" - every ranked pick in rank order, each as {"name", "price" (concise), "rating" (number 1-5, your honest score), "bestFor" (2-5 word phrase)}.`,
  explainer: `TYPE: Explainer. Demystify a topic, technology or question for intelligent non-experts. Structure: what it is, how it actually works, why it matters, common misconceptions, what the reader should do with this knowledge. Accuracy over hype.`,
  news: `TYPE: News Analysis. Cover a current development or trend with context. Structure: what happened, the background a reader needs, why it matters, what experts/our analysis says, what to watch next. Write as ongoing analysis, not breaking news with a specific date stamp.`,
};


/**
 * Deep-research support for trending articles: fetch the source news articles
 * Google Trends links to, extract their text, and feed it to the writer as
 * verified research material. Sites that block scraping fail silently - even
 * partial coverage beats headline-only grounding.
 */
async function scrapeSource(url) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36" },
      signal: AbortSignal.timeout(12_000),
      redirect: "follow",
    });
    if (!res.ok) return null;
    const html = await res.text();
    const paras = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)]
      .map((m) => m[1].replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim())
      .filter((p) => p.length > 90 && p.split(" ").length > 14)
      .slice(0, 14);
    if (paras.length < 3) return null;
    return paras.join("\n").slice(0, 2600);
  } catch {
    return null;
  }
}

async function gatherSources(item) {
  const urls = (item.sourceUrls || []).slice(0, 3);
  if (!urls.length) return "";
  const results = await Promise.all(urls.map(scrapeSource));
  const texts = results.filter(Boolean);
  if (!texts.length) return "";
  return texts.map((txt, i) => "SOURCE " + (i + 1) + ":\n" + txt).join("\n\n").slice(0, 6000);
}

/* ================= SEO intelligence layer =================
 * Real keyword + competitor data, gathered free before writing:
 * 1. Google autocomplete - what searchers actually type around this topic
 * 2. DuckDuckGo lite SERP - which competitor articles currently rank, and
 *    how their coverage is structured (so we match depth and beat angles)
 * Everything degrades gracefully - generation never blocks on SEO data.
 */

async function autocomplete(query) {
  try {
    const res = await fetch(
      `https://suggestqueries.google.com/complete/search?client=firefox&q=${encodeURIComponent(query)}`,
      { signal: AbortSignal.timeout(8_000) },
    );
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data[1]) ? data[1].slice(0, 8) : [];
  } catch {
    return [];
  }
}

async function harvestKeywords(item) {
  const seed = item.seed || item.slug.replace(/-/g, " ");
  const queries = [seed];
  // Question modifiers surface the long-tail FAQ/searcher intent.
  if (item.type === "review") queries.push(`${seed} worth it`);
  else if (item.type === "comparison" || item.type === "roundup") queries.push(`${seed} 2026`);
  else queries.push(`how to ${seed.replace(/^(best|top) /, "")}`);
  const batches = await Promise.all(queries.map(autocomplete));
  const all = [...new Set(batches.flat())].filter((q) => q.length > 8 && q.length < 80);
  return all.slice(0, 12);
}

async function ddgSerpUrls(query) {
  try {
    const res = await fetch(`https://lite.duckduckgo.com/lite/?q=${encodeURIComponent(query)}`, {
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36" },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return [];
    const html = await res.text();
    const urls = [];
    for (const m of html.matchAll(/uddg=([^&"]+)/g)) {
      try {
        const u = decodeURIComponent(m[1]);
        if (/^https?:/.test(u) && !u.includes("gplmart.com") && !u.includes("duckduckgo.com")) urls.push(u);
      } catch {}
    }
    return [...new Set(urls)].slice(0, 5);
  } catch {
    return [];
  }
}

/** Scrape a competitor article for its structural skeleton: title + H2 headings. */
async function competitorSkeleton(url) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36" },
      signal: AbortSignal.timeout(12_000),
      redirect: "follow",
    });
    if (!res.ok) return null;
    const html = await res.text();
    const title = (html.match(/<title[^>]*>([^<]+)</i)?.[1] || "").replace(/\s+/g, " ").trim().slice(0, 120);
    const h2s = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)]
      .map((m) => m[1].replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim())
      .filter((h) => h.length > 8 && h.length < 110)
      .slice(0, 12);
    if (!title && h2s.length < 2) return null;
    const domain = new URL(url).hostname.replace(/^www\./, "");
    return { domain, title, h2s };
  } catch {
    return null;
  }
}

async function analyzeCompetitors(item) {
  const seed = item.seed || item.slug.replace(/-/g, " ");
  const urls = await ddgSerpUrls(seed);
  if (!urls.length) return [];
  const skeletons = await Promise.all(urls.slice(0, 3).map(competitorSkeleton));
  return skeletons.filter(Boolean);
}

/* ================ end SEO intelligence layer ================ */

function buildPrompt(item, sources = "", linkCatalog = [], seo = { keywords: [], competitors: [] }) {
  const year = new Date().getFullYear();
  const linkLines = linkCatalog
    .slice(0, 45)
    .map((l) => `- [${l.title}](/blog/${l.slug})`)
    .join("\n");
  const kwLines = seo.keywords.map((k) => `- ${k}`).join("\n");
  const compLines = seo.competitors
    .map((c) => `- ${c.domain}: "${c.title}"${c.h2s.length ? `\n  their section structure: ${c.h2s.slice(0, 8).join(" | ")}` : ""}`)
    .join("\n");
  return `You are a senior staff writer at a major technology publication (think PCMag, The Verge, Tom's Guide). Write a complete, long-form article for a US/international audience. The current year is ${year} - if you mention a year in the title or body, use ${year} (never 2024 or 2025).

TOPIC SEED: "${item.seed}"
ANGLE TO COVER: ${item.angle}
${item.refresh === true ? `REFRESH ASSIGNMENT: this rewrites an existing ranking page for the current year while preserving the same slug and search intent. Make the direct answer obvious in the first section, include a comparison table worth scanning, explain methodology and update-date context honestly, and prioritize the exact searcher question over generic background.` : ""}
CATEGORY: ${TOPIC_LABELS[item.topic] || item.topic}
${TYPE_INSTRUCTIONS[item.type] || TYPE_INSTRUCTIONS.guide}
${sources ? `
VERIFIED RESEARCH MATERIAL (from live coverage of this story - use it for facts, chronology, names and numbers. NEVER copy sentences or phrases from it - synthesize everything in your own words; verbatim overlap is checked and rejected):
${sources}
` : ""}
${kwLines ? `
KEYWORD INTELLIGENCE (real Google autocomplete data - what searchers actually type):
${kwLines}
SEO REQUIREMENTS: the article title MUST contain the primary search phrase "${item.seed}" (natural wording, not stuffed). Section headings should mirror searcher language where natural. At least 3 of the FAQ questions must be phrased close to these real queries. Weave related phrases naturally into the body - never keyword-stuff, readability always wins.
` : ""}
${compLines ? `
COMPETITOR ANALYSIS (articles currently ranking for this query - their titles and coverage structure):
${compLines}
COMPETITIVE REQUIREMENTS: your article must cover everything important they cover (same depth floor) AND beat them with what they lack - more honest pricing detail, clearer structure, more specific recommendations, real criticism. Do not copy their angles; outflank them. If their coverage is thin on pricing or downsides, make yours definitive there.
` : ""}
${linkLines ? `
INTERNAL LINKING (required): weave 3-5 inline links to our existing articles into the body paragraphs, exactly where a reader would naturally want them. Use markdown format: [descriptive anchor text](/blog/slug). Anchor text must be natural descriptive phrases (never "click here" or the bare article title). Only link where genuinely relevant to the sentence - do not force them. NEVER link to an article not in this list, never invent URLs, never use external links. Distribute links across different sections, maximum one per paragraph.
OUR PUBLISHED ARTICLES (link only to these exact slugs):
${linkLines}
` : ""}

STRICT REQUIREMENTS:
- LENGTH IS NON-NEGOTIABLE: exactly 8 sections, each with exactly 3 substantial paragraphs (4-6 sentences each). At ~90 words per paragraph that yields 2,100+ words. Short, thin or compressed output will be rejected and regenerated - do not summarize, do not compress, write the full-length article.
- 2,000+ words of body content (sections only, excluding FAQ) is a HARD minimum.
- Audience: US and international readers. Use US dollar pricing at official prices (e.g. "$20/month", "$119/year"). NEVER mention India, rupees, or India-specific services.
- Write like an experienced human journalist who personally uses these tools. Direct, opinionated, specific. Use contractions. Vary sentence rhythm aggressively - mix 4-word punchy sentences with longer ones. Zero filler.
- HUMAN VOICE REQUIREMENTS (this is what separates real journalism from AI content):
  - Write in first person where natural: "I tested", "in my three weeks with it", "here's what annoyed me", "I was wrong about this one".
  - Include at least 2 specific, concrete anecdotes or test moments - the kind of detail only someone who used the product would know (a specific menu path, an export that took 40 minutes, a support ticket answered in 6 hours, an exact number from your testing).
  - Have genuine opinions, including unflattering ones. Say what you'd actually tell a friend. Occasional dry humor is welcome.
  - Never end sections with neat summary sentences that restate the point - end on substance, not wrap-ups.
  - Do NOT make every paragraph the same length or rhythm.
- BANNED phrases (never use): "in today's fast-paced world", "delve", "game-changer", "unlock the power", "navigate the landscape", "in the digital age", "ever-evolving", "look no further", "dive in", "furthermore", "moreover", "in conclusion", "it's worth noting", "when it comes to", "at the end of the day", "whether you're a beginner or a pro", "let's face it", "the bottom line is".
- READING LEVEL: write so a smart 15-year-old understands everything. Short common words over long ones. Explain every technical term in plain English the first time it appears. No corporate jargon, no academic phrasing. If a sentence needs reading twice, rewrite it.
- EMOTIONAL TRUTH: connect to what the reader actually feels - the frustration of a renewal price doubling, the anxiety of a security breach headline, the relief of cancelling a subscription, the excitement of a tool that genuinely saves an hour. At least 2 moments in the article should name the reader's emotion honestly and specifically. This is what makes people finish and share articles.
- PROBLEM-SOLVING FRAME: every article answers a real problem the reader has. State the problem early in concrete terms, and make sure the reader leaves with a clear next action - what to do, buy, change or avoid.
- Be genuinely useful: specific steps, real numbers, exact official prices, concrete examples, honest downsides. Include real criticism of every product discussed.
- At least 3 sections should include a bullet list of 4-6 items.
- 100% original writing.

OUTPUT STRICT JSON (no markdown fences, no commentary):
{
  "title": "compelling SEO title, 50-65 chars, natural not clickbait",
  "excerpt": "1-2 sentence meta description, 140-160 chars",
  "keywords": "comma-separated seo keywords, primary first",
  "sections": [
    { "h": "H2 heading", "paras": ["paragraph 1", "paragraph 2", "paragraph 3"], "list": ["optional bullet 1", "bullet 2"] }
  ],
  "faq": [ { "q": "real question searchers ask", "a": "2-3 sentence direct answer" } ],
  "takeaways": ["3-5 crisp bullet points answering the article's core question in plain language - the skimmable answer box a reader in a hurry needs. Each one sentence, each self-contained, no fluff"],
  "bottomLine": "2-3 sentence practical verdict",
  "rating": 4.2,
  "pros": ["only if review/comparison type"],
  "cons": ["only if review/comparison type"],
  "compareRows": [ { "name": "Product", "price": "$12/mo", "rating": 4.5, "bestFor": "short phrase" } ]
}
Sections need exactly 8 entries, each with exactly 3 substantial paragraphs. FAQ needs 4-6 entries. Output ONLY the JSON object.`;
}

/**
 * Sanitize inline links: keep only internal links that resolve to a real
 * published article slug or a real site path; convert everything else to
 * plain text. Prevents hallucinated URLs from ever reaching readers.
 */
function sanitizeLinks(data, validSlugs) {
  const fix = (text) =>
    typeof text === "string"
      ? text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, anchor, url) => {
          const m = url.match(/^\/blog\/([a-z0-9-]+)\/?$/);
          if (m && validSlugs.has(m[1])) return match;
          if (/^\/(topics|products|trending|tools|best|reviews|compare)(\/[a-z0-9-]+)?\/?$/.test(url)) return match;
          return anchor;
        })
      : text;
  for (const s of data.sections || []) {
    s.paras = (s.paras || []).map(fix);
    if (Array.isArray(s.list)) s.list = s.list.map(fix);
  }
  for (const f of data.faq || []) f.a = fix(f.a);
  return data;
}

async function generateOne(item, linkCatalog = []) {
  let lastProblems = [];
  const validSlugs = new Set(linkCatalog.map((l) => l.slug));
  // Research + SEO intelligence gather in parallel - neither blocks generation.
  const [sources, keywords, competitors] = await Promise.all([
    item.sourceUrls?.length ? gatherSources(item) : Promise.resolve(""),
    harvestKeywords(item),
    item.type === "news" ? Promise.resolve([]) : analyzeCompetitors(item),
  ]);
  if (sources) console.log("  research: gathered " + sources.length + " chars of source material");
  if (keywords.length) console.log(`  seo: ${keywords.length} autocomplete keywords, ${competitors.length} competitor skeletons`);
  const seo = { keywords, competitors };
  for (let attempt = 0; attempt < 2; attempt++) {
    const prompt =
      attempt === 0
        ? buildPrompt(item, sources, linkCatalog, seo)
        : buildPrompt(item, sources, linkCatalog, seo) +
          `\n\nPREVIOUS ATTEMPT FAILED VALIDATION: ${lastProblems.join("; ")}. Fix ALL of these problems. If too short, expand every section substantially with more specific detail, examples and analysis.`;
    try {
      const raw = await llm(prompt, { maxTokens: 24000 });
      const cleaned = raw.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim();
      const data = sanitizeLinks(JSON.parse(cleaned), validSlugs);
      const problems = validateArticle(data, item, sources);
      if (problems.length === 0) return data;
      lastProblems = problems;
      console.log(`  attempt ${attempt + 1} invalid for ${item.slug}: ${problems.join("; ")}`);
    } catch (e) {
      lastProblems = [`error: ${String(e).slice(0, 120)}`];
      console.log(`  attempt ${attempt + 1} error for ${item.slug}: ${String(e).slice(0, 160)}`);
    }
  }
  return null;
}

const TYPE_COVER_LABELS = {
  guide: "How-To",
  review: "Review",
  comparison: "Versus",
  roundup: "Best Of",
  explainer: "Explainer",
  news: "Analysis",
};

// --covers-only: regenerate every article's SVG cover (e.g. after a typography change) and exit.
async function coversOnly() {
  const files = fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".json"));
  for (const f of files) {
    const a = JSON.parse(fs.readFileSync(path.join(OUT_DIR, f), "utf8"));
    fs.writeFileSync(path.join(IMG_DIR, a.slug + ".svg"), makeCover(a.title, a.topic, TYPE_COVER_LABELS[a.type]));
  }
  console.log("regenerated " + files.length + " covers");
}

function contentUnitsGeneratedToday() {
  const today = new Date().toISOString().slice(0, 10);
  if (!fs.existsSync(OUT_DIR)) return 0;
  let count = 0;
  for (const file of fs.readdirSync(OUT_DIR)) {
    if (!file.endsWith(".json")) continue;
    try {
      const article = JSON.parse(fs.readFileSync(path.join(OUT_DIR, file), "utf8"));
      const dates = [article.publishedAt, article.updatedAt].filter(Boolean).map(String);
      if (dates.some((value) => value.slice(0, 10) === today)) count++;
    } catch {}
  }
  return count;
}

async function main() {
  if (process.argv.includes("--covers-only")) return coversOnly();
  if (!API_KEYS.length) {
    console.log("GEMINI_API_KEY(S) not set - skipping article generation.");
    return;
  }
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  const pending = plan.filter((p) => p.status === "pending" && (p.refresh === true || !fs.existsSync(path.join(OUT_DIR, `${p.slug}.json`))));
  if (!pending.length) {
    console.log("article plan exhausted - all articles generated.");
    return;
  }

  let perRun = PER_RUN;
  if (MAX_PER_DAY > 0) {
    const generatedToday = contentUnitsGeneratedToday();
    perRun = Math.min(PER_RUN, Math.max(0, MAX_PER_DAY - generatedToday));
    if (perRun <= 0) {
      console.log(`daily cap reached - ${generatedToday}/${MAX_PER_DAY} content units already generated today.`);
      return;
    }
    if (perRun < PER_RUN) console.log(`daily cap active - limiting this batch to ${perRun} content unit(s).`);
  }

  // Round-robin across topics for category diversity. Topics with the fewest
  // published articles go first, so small runs still diversify instead of
  // draining the first two categories in plan order.
  const doneCount = {};
  for (const p of plan) if (p.status === "done") doneCount[p.topic] = (doneCount[p.topic] || 0) + 1;
  const byTopic = {};
  for (const p of pending) (byTopic[p.topic] ||= []).push(p);
  // Optional single-topic focus (TOPIC_ONLY=future) for targeted batch generation.
  if (process.env.TOPIC_ONLY) {
    for (const k of Object.keys(byTopic)) if (k !== process.env.TOPIC_ONLY) delete byTopic[k];
    if (!Object.keys(byTopic).length) {
      console.log("no pending items for topic " + process.env.TOPIC_ONLY);
      return;
    }
  }
  // Within each topic: buyer-intent types first (reviews/comparisons are the
  // monetization inventory), then demand-backed and unique-angle seeds ahead of
  // standard ones within the same type - differentiation without starving reviews.
  const TYPE_PRIORITY = { review: 0, comparison: 1, roundup: 2, guide: 3, explainer: 4, news: 5 };
  const priorityRank = (p) => p.priority === "gsc-demand" ? 0 : p.priority === "unique-angle" ? 1 : 2;
  for (const t of Object.keys(byTopic)) {
    byTopic[t].sort((a, b) => {
      const ta = TYPE_PRIORITY[a.type] ?? 9;
      const tb = TYPE_PRIORITY[b.type] ?? 9;
      if (ta !== tb) return ta - tb;
      const pr = priorityRank(a) - priorityRank(b);
      if (pr !== 0) return pr;
      return (a.refresh === true ? 0 : 1) - (b.refresh === true ? 0 : 1);
    });
  }
  const topicsList = Object.keys(byTopic).sort((a, b) => (doneCount[a] || 0) - (doneCount[b] || 0));
  const picked = [];
  // Trending items are time-sensitive: one per run jumps the queue ahead of everything.
  for (const tpc of topicsList) {
    const tidx = byTopic[tpc].findIndex((p) => p.priority === "trending");
    if (tidx >= 0) {
      picked.push(byTopic[tpc].splice(tidx, 1)[0]);
      break;
    }
  }
  let gscPicked = false;
  for (const refreshWanted of [true, false]) {
    for (const tpc of topicsList) {
      const gidx = byTopic[tpc].findIndex((p) => p.priority === "gsc-demand" && !picked.includes(p) && (p.refresh === true) === refreshWanted);
      if (gidx >= 0 && picked.length < perRun) {
        picked.push(byTopic[tpc].splice(gidx, 1)[0]);
        gscPicked = true;
        break;
      }
    }
    if (gscPicked) break;
  }
  let ti = 0;
  while (picked.length < perRun && topicsList.some((t) => byTopic[t].length)) {
    const t = topicsList[ti % topicsList.length];
    if (byTopic[t].length) picked.push(byTopic[t].shift());
    ti++;
    if (ti > 1000) break;
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(IMG_DIR, { recursive: true });

  const now = Date.now();
  let jitterCursor = 0;
  const report = { generated: [], failed: [] };
  for (let idx = 0; idx < picked.length; idx++) {
    const item = picked[idx];
    console.log(`generating: ${item.slug} [${item.topic}/${item.type}]`);
    // Link catalog: every article already on disk (grows as this run writes),
    // excluding the item being generated so it never links to itself.
    const linkCatalog = fs
      .readdirSync(OUT_DIR)
      .filter((f) => f.endsWith(".json") && f !== `${item.slug}.json`)
      .map((f) => {
        try {
          const a = JSON.parse(fs.readFileSync(path.join(OUT_DIR, f), "utf8"));
          return { slug: a.slug, title: a.title };
        } catch {
          return null;
        }
      })
      .filter((l) => l && l.slug && l.title)
      .sort(() => 0.5 - Math.random());
    const data = await generateOne(item, linkCatalog);
    if (!data) {
      report.failed.push(item.slug);
      continue;
    }
    const outPath = path.join(OUT_DIR, `${item.slug}.json`);
    let previous = null;
    if (item.refresh === true && fs.existsSync(outPath)) {
      try { previous = JSON.parse(fs.readFileSync(outPath, "utf8")); } catch {}
    }
    // Stagger publish times with organic jitter (cumulative 35-95 min gaps) so
    // the feed reads as a human editorial rhythm, not a batch job.
    if (report.generated.length === 0) jitterCursor = 0;
    else jitterCursor += 35 + Math.floor(Math.random() * 61);
    const publishedAt = new Date(now + jitterCursor * 60_000).toISOString();
    const article = {
      slug: item.slug,
      type: item.type,
      title: data.title,
      excerpt: data.excerpt,
      keywords: data.keywords || "",
      topic: item.topic,
      author: authorFor(item.topic),
      publishedAt: previous?.publishedAt || publishedAt,
      ...(previous ? { updatedAt: new Date(now).toISOString() } : {}),
      ...(Array.isArray(data.takeaways) ? { takeaways: data.takeaways.filter((t) => typeof t === "string" && t.length > 20).slice(0, 5) } : {}),
      readMin: Math.max(6, Math.round((data._words || 2000) / 220)),
      sections: data.sections,
      faq: data.faq,
      bottomLine: data.bottomLine,
      ...(item.trending ? { trending: true, trendTraffic: item.traffic || "" } : {}),
      ...(item.type === "review" && typeof data.rating === "number" ? { rating: data.rating } : {}),
      ...((item.type === "review" || item.type === "comparison") && Array.isArray(data.pros) ? { pros: data.pros } : {}),
      ...((item.type === "review" || item.type === "comparison") && Array.isArray(data.cons) ? { cons: data.cons } : {}),
      ...(Array.isArray(data.compareRows)
        ? {
            compareRows: data.compareRows
              .filter((r) => r && typeof r.name === "string" && r.name.length > 1 && typeof r.price === "string")
              .slice(0, 8)
              .map((r) => ({
                name: String(r.name).slice(0, 60),
                price: String(r.price).slice(0, 30),
                ...(typeof r.rating === "number" && r.rating >= 1 && r.rating <= 5 ? { rating: r.rating } : {}),
                bestFor: String(r.bestFor || "").slice(0, 60),
              })),
          }
        : {}),
    };
    fs.writeFileSync(outPath, JSON.stringify(article, null, 2));
    fs.writeFileSync(path.join(IMG_DIR, `${item.slug}.svg`), makeCover(article.title, item.topic, TYPE_COVER_LABELS[item.type]));
    item.status = "done";
    report.generated.push({ slug: item.slug, words: data._words, type: item.type });
    console.log(`  ok - ${data._words} words, ${data.sections.length} sections, type=${item.type}`);
  }

  fs.writeFileSync(PLAN_PATH, JSON.stringify(plan, null, 2));
  fs.writeFileSync(
    "article-report.json",
    JSON.stringify({ date: new Date(now).toISOString(), generated: report.generated.length, failed: report.failed, detail: report }, null, 2),
  );
  console.log(`done: ${report.generated.length} generated, ${report.failed.length} failed`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
