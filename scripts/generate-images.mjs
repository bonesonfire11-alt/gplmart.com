#!/usr/bin/env node
/**
 * Editorial image generation for GPLMart articles.
 *
 * Generates, per article:
 *   public/img/articles/<slug>-cover.jpg    - the hero/cover image (1200x675)
 *   public/img/articles/<slug>-inline-N.jpg - inline image placed after section N (0-based)
 *
 * Provider: Cloudflare Workers AI - FLUX.1 Schnell. Free tier covers dozens of
 * images per day (10k neurons/day, ~500/image), no watermarks, no expiry.
 *
 * Auth resolution order:
 *   1. CF_API_TOKEN + CF_ACCOUNT_ID env (CI path - create a token with the
 *      "Workers AI" template in the Cloudflare dashboard)
 *   2. Local wrangler OAuth login (~/.wrangler or %APPDATA%/xdg.config/.wrangler),
 *      refreshed automatically via `npx wrangler whoami` when expired.
 *
 * Usage:
 *   node scripts/generate-images.mjs           # missing images only
 *   node scripts/generate-images.mjs --force   # regenerate everything
 *   node scripts/generate-images.mjs --slug=x  # one article
 *
 * Style is deliberately consistent: warm editorial photography, shallow depth of
 * field, no readable text in frame - the publication look stays coherent.
 */
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execSync } from "node:child_process";
import sharp from "sharp";

const ARTICLES_DIR = "content/articles";
const IMG_DIR = "public/img/articles";
const MODEL = process.env.CF_IMAGE_MODEL || "@cf/black-forest-labs/flux-1-schnell";
const FORCE = process.argv.includes("--force");
const ONLY_SLUG = (process.argv.find((a) => a.startsWith("--slug=")) || "").split("=")[1] || null;
// One mid-article image is the editorial standard for pieces this length.
const INLINE_SECTION_INDEXES = [2];

const STYLE =
  "Editorial magazine photograph, warm natural light, shallow depth of field, photorealistic, premium publication quality, muted warm color grade. The scene contains zero text-like marks: no paper, notebooks, packaging, screens or signs anywhere in frame; never render letters, words, numbers, handwriting, keyboards with visible key labels, or logos. Screens if present are pure soft blurred color glow only. No people looking at the camera.";

const TOPIC_VISUALS = {
  "ai-tools": "a minimalist desk seen from behind a person's shoulder, laptop showing only a soft blurred colorful glow, steam rising from a coffee cup, soft window light",
  "ai-video": "a dim creative studio with an ultrawide monitor glowing soft abstract blurred color gradients, warm practical lights, shallow depth",
  "vpn-privacy": "a small brass padlock and key in sharp focus on a wooden desk, laptop glowing soft blurred blue in the dark background, morning light",
  security: "a clean dark desk with a laptop glowing only soft abstract blurred teal light, dramatic soft side light, minimalist objects",
  "video-creativity": "a creator desk with a camera and microphone in sharp focus, monitor glowing soft abstract blurred colors behind, warm afternoon light",
  "office-productivity": "an organized bright workspace, laptop showing soft blurred color glow, a pen and small plant in focus, morning light",
  "streaming-entertainment": "a cozy living room at dusk, large TV glowing soft blurred colorful abstract light, popcorn bowl in sharp focus on the sofa",
  "developer-tools": "a developer workstation in warm lamplight, monitor glowing soft abstract colored bokeh blur, mechanical keyboard silhouetted in focus",
  "ecommerce-business": "a small business packing station, plain unmarked cardboard boxes and tape in focus, laptop glow blurred in the warm background",
  "hosting-web": "a minimalist server room corridor with soft blue and warm bokeh lights out of focus, shallow depth of field, no readable labels",
  "mobile-apps": "a smartphone lying face up on a clean desk glowing only soft abstract blurred colors, bright blurred cafe background, morning light",
  "tech-guides": "a bright tidy home office desk with a laptop glowing soft abstract blurred colors, coffee cup and small plant, morning window light",
  "open-source": "a bright community workspace with green plants, laptops glowing soft blurred abstract colors, warm sunlight, collaborative feel",
  future: "a minimalist desk at dusk with abstract holographic light reflections on the wall, futuristic but realistic, soft blue and warm tones",
};

function visualFor(article) {
  return TOPIC_VISUALS[article.topic] || TOPIC_VISUALS["tech-guides"];
}

function coverPrompt(article) {
  return `${visualFor(article)}. Wide cinematic composition with copy space on one side. ${STYLE}`;
}

/**
 * Section-aware visual briefs: Gemini reads what the section actually says and
 * art-directs a photograph that illustrates its specific content - not generic
 * topic decoration. Falls back to heading-derived prompts without a key.
 */
async function sectionBrief(article, sectionIndex) {
  const key = (process.env.GEMINI_API_KEYS || process.env.GEMINI_API_KEY || "").split(",")[0]?.trim();
  const section = article.sections[sectionIndex];
  if (!key || !section) return null;
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${key}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are the photo editor of a tech magazine. Read this article section and describe ONE photographic scene that specifically illustrates what it teaches or argues - the objects, the action, the moment. Real-world objects and scenes only: absolutely no screens with readable content, no paper, no text anywhere. One concise sentence of visual description, no preamble.\n\nSECTION HEADING: ${section.h}\n\nSECTION CONTENT:\n${(section.paras || []).join("\n").slice(0, 1200)}`,
            }],
          }],
          generationConfig: { temperature: 0.6, maxOutputTokens: 120 },
        }),
      },
    );
    if (!res.ok) return null;
    const data = await res.json();
    const brief = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    return brief && brief.length > 30 && brief.length < 500 ? brief : null;
  } catch {
    return null;
  }
}

/**
 * Product cover art direction: Gemini reads the product's title/description and
 * art-directs a photographic scene evoking what the product helps the buyer do.
 * Never text, logos or UI - real-world objects and moments only.
 */
async function productBrief(product) {
  const key = (process.env.GEMINI_API_KEYS || process.env.GEMINI_API_KEY || "").split(",")[0]?.trim();
  if (!key) return null;
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${key}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are the photo editor of a premium digital-products store. This product is a downloadable digital good (${product.category}). Describe ONE photographic scene for its store cover that evokes the outcome the buyer wants - the objects, the mood, the moment. Aspirational but realistic: real-world objects and scenes only, absolutely no screens with readable content, no paper with text, no packaging, no books with covers, no words or letters anywhere. One concise sentence of visual description, no preamble.\n\nPRODUCT: ${product.title}\n\nDESCRIPTION:\n${(product.short || product.description || "").slice(0, 600)}`,
            }],
          }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 120 },
        }),
      },
    );
    if (!res.ok) return null;
    const data = await res.json();
    const brief = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    return brief && brief.length > 30 && brief.length < 500 ? brief : null;
  } catch {
    return null;
  }
}

const PRODUCT_CATEGORY_VISUALS = {
  ebook: "a tablet e-reader lying on a warm wooden desk beside a ceramic coffee cup, soft morning window light, shallow depth of field",
  "skill-pack": "a minimalist creative workspace seen from above, mechanical keyboard and notebook-free clean desk, warm afternoon light",
  "spreadsheet-pack": "a bright organized desk with a laptop glowing soft abstract blurred colors, calculator and glasses in focus, morning light",
  "swipe-file": "a copywriter's desk with a vintage typewriter-style keyboard, coffee steam rising, warm lamp light, shallow depth",
  "template-pack": "a designer's tidy studio desk with color swatch cards face-down, pen cup and plant in focus, bright natural light",
  bundle: "a premium flat-lay of minimalist workspace objects on dark walnut wood, dramatic soft side light, luxurious mood",
};

async function productPrompt(product) {
  const brief = await productBrief(product);
  if (brief) return `${brief}. Premium ecommerce editorial photograph. ${STYLE}`;
  const base = PRODUCT_CATEGORY_VISUALS[product.category] || PRODUCT_CATEGORY_VISUALS["template-pack"];
  return `${base}. Premium ecommerce editorial photograph. ${STYLE}`;
}

async function inlinePrompt(article, sectionIndex) {
  const section = article.sections[sectionIndex];
  const brief = await sectionBrief(article, sectionIndex);
  if (brief) {
    return `${brief}. Close-up editorial detail photograph, tight crop, shallow depth of field. ${STYLE}`;
  }
  const heading = section?.h || article.title;
  const concept = heading.replace(/[^a-z0-9 ]/gi, " ").slice(0, 80);
  return `Close-up detail photograph evoking the idea of "${concept}". Tight crop, hands or objects in focus, different angle from a wide establishing shot, in the world of: ${visualFor(article)}. ${STYLE}`;
}

function wranglerTomlPaths() {
  const paths = [];
  if (process.env.APPDATA) paths.push(path.join(process.env.APPDATA, "xdg.config", ".wrangler", "config", "default.toml"));
  paths.push(path.join(os.homedir(), ".config", ".wrangler", "config", "default.toml"));
  paths.push(path.join(os.homedir(), ".wrangler", "config", "default.toml"));
  return paths;
}

function readWranglerToken() {
  for (const p of wranglerTomlPaths()) {
    try {
      const toml = fs.readFileSync(p, "utf8");
      const token = (toml.match(/oauth_token = "([^"]+)"/) || [])[1];
      const expiry = (toml.match(/expiration_time = "([^"]+)"/) || [])[1];
      if (token) return { token, expired: expiry ? new Date(expiry).getTime() < Date.now() : false };
    } catch {}
  }
  return null;
}

function refreshWrangler() {
  try {
    execSync("npx wrangler whoami", { stdio: "ignore", timeout: 90_000 });
    return true;
  } catch {
    return false;
  }
}

/**
 * Auth chain: primary account first, secondary as quota fallback, wrangler
 * OAuth last (local dev on the original account). When one account exhausts
 * its daily free neurons, generation continues on the next seamlessly.
 */
async function resolveAuthChain() {
  const chain = [];
  if (process.env.CF_API_TOKEN && process.env.CF_ACCOUNT_ID) {
    chain.push({ token: process.env.CF_API_TOKEN, account: process.env.CF_ACCOUNT_ID, label: "primary" });
  }
  if (process.env.CF_API_TOKEN_2 && process.env.CF_ACCOUNT_ID_2) {
    chain.push({ token: process.env.CF_API_TOKEN_2, account: process.env.CF_ACCOUNT_ID_2, label: "secondary" });
  }
  let creds = readWranglerToken();
  if (creds?.expired) {
    console.log("wrangler token expired - refreshing...");
    if (refreshWrangler()) creds = readWranglerToken();
  }
  if (creds) {
    const account = process.env.CF_ACCOUNT_ID_FALLBACK || "551d3e17731b014c17c698dcbe23ea54";
    // Skip wrangler auth if it is the same account as an env token already in the chain.
    if (!chain.some((c) => c.account === account)) {
      chain.push({ token: creds.token, account, label: "wrangler-fallback", wrangler: true });
    }
  }
  return chain;
}

/** Editorial team portraits - generated once, then skipped (files exist). */
const AUTHOR_PORTRAITS = [
  { slug: "marcus-reed", prompt: "Professional editorial headshot portrait of a man in his early 40s, software reviewer, short brown hair, light stubble, wearing a casual dark blue button-down shirt, warm confident slight smile, soft studio lighting, plain neutral warm gray background, photorealistic, sharp focus on eyes, shallow depth of field, magazine quality photography, head and shoulders only" },
  { slug: "elena-vargas", prompt: "Professional editorial headshot portrait of a latina woman in her early 30s, creative tech writer, dark wavy shoulder-length hair, wearing a black top, confident friendly expression, soft studio lighting, plain neutral warm gray background, photorealistic, sharp focus on eyes, shallow depth of field, magazine quality photography, head and shoulders only" },
  { slug: "david-okenfor", prompt: "Professional editorial headshot portrait of a Black man in his mid 40s, technology editor, short hair, thin rectangular glasses, wearing a charcoal henley shirt, thoughtful warm expression, soft studio lighting, plain neutral warm gray background, photorealistic, sharp focus on eyes, shallow depth of field, magazine quality photography, head and shoulders only" },
  { slug: "priya-nandakumar", prompt: "Professional editorial headshot portrait of a South Asian woman in her mid 30s, how-to guides writer, dark hair pulled back, wearing a rust colored blouse, approachable confident smile, soft studio lighting, plain neutral warm gray background, photorealistic, sharp focus on eyes, shallow depth of field, magazine quality photography, head and shoulders only" },
];

async function generateImage(prompt, outPath, auth, { square = false } = {}) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${auth.account}/ai/run/${MODEL}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${auth.token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, steps: 4 }),
        signal: AbortSignal.timeout(180_000),
      });
      if (res.status === 401 || res.status === 403) {
        if (auth.wrangler && attempt === 0 && refreshWrangler()) {
          const creds = readWranglerToken();
          if (creds) auth.token = creds.token;
          continue;
        }
        console.error(`  auth rejected on ${auth.label || "account"} - check token permissions`);
        return "auth";
      }
      if (!res.ok) {
        const body = await res.text();
        console.error(`  cf error ${res.status}: ${body.slice(0, 140)}`);
        if (res.status === 429) return "quota";
        return "fail";
      }
      const data = await res.json();
      const b64 = data.result?.image;
      if (!b64) {
        console.error("  no image in response");
        return "fail";
      }
      // Square source -> wide editorial crop (or square for portraits), compressed for the web.
      const img = sharp(Buffer.from(b64, "base64"));
      if (square) {
        await img.resize(512, 512, { fit: "cover", position: "attention" }).jpeg({ quality: 85 }).toFile(outPath);
      } else {
        await img.resize(1200, 675, { fit: "cover", position: "attention" }).jpeg({ quality: 82 }).toFile(outPath);
        if (outPath.endsWith(".jpg")) {
          await sharp(Buffer.from(b64, "base64")).resize(640, 360, { fit: "cover", position: "attention" }).jpeg({ quality: 80 }).toFile(outPath.replace(/.jpg$/, "-w640.jpg"));
        }
      }
      return "ok";
    } catch (e) {
      console.error(`  fetch error: ${String(e).slice(0, 120)}`);
      return "fail";
    }
  }
  return "fail";
}

/**
 * Failover generation: walk the auth chain, advancing past accounts that hit
 * their daily quota. The chain position persists across images, so once the
 * primary exhausts, the rest of the run goes straight to the fallback.
 */
function makeFailover(chain) {
  let pos = 0;
  return async function generate(prompt, outPath, opts) {
    while (pos < chain.length) {
      const result = await generateImage(prompt, outPath, chain[pos], opts);
      if (result === "quota") {
        console.log(`  quota exhausted on ${chain[pos].label} - failing over to next account`);
        pos++;
        continue;
      }
      if (result === "auth") {
        pos++;
        continue;
      }
      return result;
    }
    return "quota";
  };
}

async function main() {
  const chain = await resolveAuthChain();
  if (!chain.length) {
    console.log("No Cloudflare auth found - set CF_API_TOKEN + CF_ACCOUNT_ID or run: npx wrangler login");
    return;
  }
  console.log(`auth chain: ${chain.map((c) => c.label).join(" -> ")}`);
  const generate = makeFailover(chain);
  fs.mkdirSync(IMG_DIR, { recursive: true });
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
  let made = 0, skipped = 0, failed = 0, quotaStop = false;

  for (const f of files) {
    if (quotaStop) break;
    const article = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
    if (ONLY_SLUG && article.slug !== ONLY_SLUG) continue;

    const jobs = [{ out: path.join(IMG_DIR, `${article.slug}-cover.jpg`), prompt: coverPrompt(article), label: "cover" }];
    for (const idx of INLINE_SECTION_INDEXES) {
      if (article.sections?.length > idx + 2) {
        jobs.push({ out: path.join(IMG_DIR, `${article.slug}-inline-${idx}.jpg`), prompt: await inlinePrompt(article, idx), label: `inline-${idx}` });
      }
    }

    let articleDirty = false;
    for (const job of jobs) {
      if (!FORCE && fs.existsSync(job.out)) { skipped++; continue; }
      console.log(`generating ${job.label}: ${article.slug}`);
      const result = await generate(job.prompt, job.out);
      if (result === "ok") { made++; console.log(`  ok - ${job.out}`); }
      else if (result === "quota") { quotaStop = true; console.log("  all accounts quota-exhausted - free tiers reset daily"); break; }
      else failed++;
      // Gentle pacing.
      await new Promise((r) => setTimeout(r, 1500));
    }
    // Wire generated images into the article JSON so templates stop falling
    // back to the flat SVG placeholder. Paths are public/ root-relative.
    const coverPath = path.join(IMG_DIR, `${article.slug}-cover.jpg`);
    if (fs.existsSync(coverPath) && article.coverImage !== `/img/articles/${article.slug}-cover.jpg`) {
      article.coverImage = `/img/articles/${article.slug}-cover.jpg`;
      articleDirty = true;
    }
    const inline = [];
    for (const idx of INLINE_SECTION_INDEXES) {
      const p = path.join(IMG_DIR, `${article.slug}-inline-${idx}.jpg`);
      if (fs.existsSync(p)) inline.push(`/img/articles/${article.slug}-inline-${idx}.jpg`);
    }
    if (inline.length && JSON.stringify(article.inlineImages || []) !== JSON.stringify(inline)) {
      article.inlineImages = inline;
      articleDirty = true;
    }
    if (articleDirty) {
      fs.writeFileSync(path.join(ARTICLES_DIR, f), JSON.stringify(article, null, 2) + "\n");
      console.log(`  wired coverImage/inlineImages into ${f}`);
    }
  }
  // Author portraits - one-time generation, run after article images so articles win the daily quota.
  const authorDir = "public/img/authors";
  fs.mkdirSync(authorDir, { recursive: true });
  for (const a of AUTHOR_PORTRAITS) {
    if (quotaStop) break;
    const out = path.join(authorDir, `${a.slug}.jpg`);
    if (!FORCE && fs.existsSync(out)) { skipped++; continue; }
    console.log(`generating author portrait: ${a.slug}`);
    const result = await generate(a.prompt, out, { square: true });
    if (result === "ok") { made++; console.log(`  ok - ${out}`); }
    else if (result === "quota") { quotaStop = true; console.log("  all accounts quota-exhausted - free tiers reset daily"); }
    else failed++;
    await new Promise((r) => setTimeout(r, 1500));
  }
  // Store product covers - photographic replacements for the legacy SVG tiles.
  // Writes the winning image path into catalog.json so templates can prefer it.
  if (!ONLY_SLUG) {
    const catalogPath = "products/catalog.json";
    const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
    const prodDir = "public/img/products";
    fs.mkdirSync(prodDir, { recursive: true });
    let catalogDirty = false;
    for (const p of catalog.items) {
      if (quotaStop) break;
      const out = path.join(prodDir, `${p.slug}.jpg`);
      const desired = `/img/products/${p.slug}.jpg`;
      if (!FORCE && fs.existsSync(out)) {
        if (p.image !== desired) { p.image = desired; catalogDirty = true; }
        else skipped++;
        continue;
      }
      console.log(`generating product cover: ${p.slug}`);
      const result = await generate(await productPrompt(p), out);
      if (result === "ok") {
        made++;
        p.image = desired;
        catalogDirty = true;
        console.log(`  ok - ${out}`);
      } else if (result === "quota") {
        quotaStop = true;
        console.log("  all accounts quota-exhausted - remaining products resume on the next daily run");
      } else failed++;
      await new Promise((r) => setTimeout(r, 1500));
    }
    if (catalogDirty) {
      fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + "\n");
      console.log("catalog.json updated with product image paths");
    }
  }
  console.log(`done: ${made} images generated, ${skipped} already existed, ${failed} failed${quotaStop ? " - stopped on rate limit" : ""}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
