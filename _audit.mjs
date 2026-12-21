// Deep site audit: crawl production routes + internal links, check status, metadata, content sanity.
const BASE = "https://gplmart.com";
const results = { errors: [], warnings: [], info: [] };

async function check(url) {
  try {
    const res = await fetch(BASE + url, { redirect: "follow", signal: AbortSignal.timeout(15000) });
    const html = await res.text();
    return { status: res.status, html, finalUrl: res.url };
  } catch (e) {
    return { status: 0, html: "", error: String(e).slice(0, 80) };
  }
}

const coreRoutes = [
  "/", "/blog", "/reviews", "/compare", "/best", "/trending", "/topics", "/authors",
  "/products", "/ebooks", "/prompts", "/skills", "/library", "/snippets", "/playground",
  "/about", "/contact", "/faq", "/how-we-test", "/tools/subscription-calculator", "/tools/liquid-check",
  "/privacy-policy", "/refund-policy", "/terms", "/copyright", "/disclaimer", "/licensing",
  "/cart", "/checkout", "/login", "/sitemap.xml", "/robots.txt", "/llms.txt",
];

console.log("=== PHASE 1: core routes");
for (const r of coreRoutes) {
  const { status, html, error } = await check(r);
  const flag = status === 200 ? "ok" : status === 0 ? "TIMEOUT/ERR" : `HTTP ${status}`;
  if (status !== 200) results.errors.push(`route ${r}: ${flag}${error ? " - " + error : ""}`);
  console.log(`${flag} ${r}`);
  if (status === 200 && !r.endsWith(".xml") && !r.endsWith(".txt")) {
    if (!/<title>/.test(html)) results.warnings.push(`${r}: missing <title>`);
    const desc = html.match(/<meta name="description" content="([^"]*)"/);
    if (!desc) results.warnings.push(`${r}: missing meta description`);
    else if (desc[1].length < 70) results.warnings.push(`${r}: short meta description (${desc[1].length} chars)`);
    if (/TODO|PLACEHOLDER|lorem ipsum/i.test(html)) results.warnings.push(`${r}: placeholder text detected`);
    if (/undefined|NaN/.test(html.replace(/undefined\$|typeof/g, ""))) {
      const m = html.match(/>undefined<|>NaN</);
      if (m) results.warnings.push(`${r}: literal undefined/NaN in output`);
    }
  }
}

console.log("\n=== PHASE 2: internal links from homepage + blog index");
const home = await check("/");
const links = [...new Set([...home.html.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]))]
  .filter((l) => !l.match(/\.(svg|jpg|png|ico|xml|txt|webmanifest)$/) && !l.startsWith("/api") && !l.startsWith("/img") && !l.startsWith("/_next"));
console.log(`found ${links.length} unique internal links`);
const broken = [];
for (const l of links.slice(0, 120)) {
  const { status } = await check(l);
  if (status !== 200) {
    broken.push(`${l} -> ${status}`);
    results.errors.push(`broken link: ${l} (HTTP ${status})`);
  }
}
console.log(broken.length ? `BROKEN:\n  ${broken.join("\n  ")}` : "all homepage links OK");

console.log("\n=== PHASE 3: article sample integrity");
const blog = await check("/blog");
const articleLinks = [...new Set([...blog.html.matchAll(/href="(\/blog\/[^"#?]+)"/g)].map((m) => m[1]))];
console.log(`${articleLinks.length} articles in index`);
for (const l of articleLinks) {
  const { status, html } = await check(l);
  if (status !== 200) { results.errors.push(`article ${l}: HTTP ${status}`); continue; }
  const hasImage = html.includes("cover.jpg") || html.includes(".svg");
  if (!hasImage) results.warnings.push(`${l}: no cover image`);
  const h1count = (html.match(/<h1/g) || []).length;
  if (h1count !== 1) results.warnings.push(`${l}: ${h1count} h1 elements`);
}

console.log("\n=== PHASE 4: SEO infrastructure");
const sitemap = await check("/sitemap.xml");
const urlCount = (sitemap.html.match(/<loc>/g) || []).length;
console.log(`sitemap urls: ${urlCount}`);
if (urlCount < 50) results.warnings.push(`sitemap thin: only ${urlCount} urls`);
const robots = await check("/robots.txt");
if (!robots.html.includes("Sitemap:")) results.warnings.push("robots.txt missing sitemap reference");
const homeCan = home.html.match(/rel="canonical" href="([^"]*)"/);
console.log(`homepage canonical: ${homeCan ? homeCan[1] : "MISSING"}`);
if (!homeCan) results.warnings.push("homepage missing canonical");
const ogImage = home.html.match(/property="og:image" content="([^"]*)"/);
if (!ogImage) results.warnings.push("homepage missing og:image");
console.log(`og:image: ${ogImage ? "present" : "MISSING"}`);

console.log("\n=== PHASE 5: performance signals");
const imgTags = (home.html.match(/<img[^>]*>/g) || []).length;
const noLazy = (home.html.match(/<img(?![^>]*loading=)[^>]*>/g) || []).length;
console.log(`homepage images: ${imgTags}, without lazy loading: ${noLazy}`);
const jpgs = [...home.html.matchAll(/src="([^"]*cover\.jpg[^"]*)"/g)].map((m) => m[1]);
if (jpgs.length) {
  const sizes = await Promise.all(jpgs.slice(0, 4).map(async (u) => {
    try { const r = await fetch(u.startsWith("http") ? u : BASE + u, { method: "HEAD" }); return Number(r.headers.get("content-length") || 0); } catch { return 0; }
  }));
  console.log(`cover jpg sizes: ${sizes.map((s) => Math.round(s / 1024) + "KB").join(", ")}`);
  if (sizes.some((s) => s > 300000)) results.warnings.push("some covers exceed 300KB");
}

console.log("\n========== SUMMARY ==========");
console.log(`ERRORS (${results.errors.length}):`);
results.errors.forEach((e) => console.log("  E: " + e));
console.log(`WARNINGS (${results.warnings.length}):`);
results.warnings.forEach((w) => console.log("  W: " + w));
