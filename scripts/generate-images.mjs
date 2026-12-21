#!/usr/bin/env node
/**
 * Editorial image generation for GPLMart articles.
 *
 * Generates, per article:
 *   public/img/articles/<slug>-cover.jpg    - the hero/cover image (16:9)
 *   public/img/articles/<slug>-inline-N.jpg - inline image placed after section N (0-based)
 *
 * Provider: Gemini image models. Requires a billing-enabled API key -
 * image generation is not included in the Gemini free tier. Set:
 *   GEMINI_API_KEY / GEMINI_API_KEYS   (same keys as text generation)
 *   GEMINI_IMAGE_MODEL                 (default gemini-2.5-flash-image)
 *
 * Usage:
 *   node --env-file=.env.local scripts/generate-images.mjs           # missing images only
 *   node --env-file=.env.local scripts/generate-images.mjs --force   # regenerate everything
 *   node --env-file=.env.local scripts/generate-images.mjs --slug x  # one article
 *
 * Style is deliberately consistent: warm editorial photography, shallow depth of
 * field, no text in frame - the publication look stays coherent across articles.
 */
import fs from "node:fs";
import path from "node:path";

const ARTICLES_DIR = "content/articles";
const IMG_DIR = "public/img/articles";
const API_KEYS = (process.env.GEMINI_API_KEYS || process.env.GEMINI_API_KEY || "")
  .split(",").map((k) => k.trim()).filter(Boolean);
const MODEL = process.env.GEMINI_IMAGE_MODEL || "gemini-2.5-flash-image";
const FORCE = process.argv.includes("--force");
const ONLY_SLUG = (process.argv.find((a) => a.startsWith("--slug=")) || "").split("=")[1] || null;
// How many inline images per article (after which sections). Keep it light:
// one mid-article image is the editorial standard for pieces this length.
const INLINE_SECTION_INDEXES = [2];

const STYLE = "Editorial magazine photograph, warm natural light, shallow depth of field, photorealistic, premium publication quality, muted warm color grade. Absolutely no text, no words, no letters, no logos, no watermarks anywhere in the image. No people looking at camera.";

const TOPIC_VISUALS = {
  "ai-tools": "a modern minimalist desk with a laptop showing an abstract colorful AI chat interface, coffee cup, soft window light",
  "ai-video": "a video editing workstation with a timeline on an ultrawide monitor glowing in a dim creative studio, warm practical lights",
  "vpn-privacy": "a laptop on a wooden desk showing an abstract world map connection dashboard, soft morning light, privacy concept with a lock and key beside the keyboard",
  security: "a clean desk with a laptop showing an abstract shield-shaped security dashboard, dramatic soft side light",
  "video-creativity": "a creator's desk with camera, microphone and laptop showing video editing software, warm afternoon light",
  "office-productivity": "an organized bright workspace with a laptop showing clean document and spreadsheet interfaces, notebook and pen, morning light",
  "streaming-entertainment": "a cozy living room at dusk with a large TV glowing with colorful abstract streaming interface, popcorn bowl on the sofa",
  "developer-tools": "a developer workstation with code on a dark screen, mechanical keyboard, warm desk lamp glow, coffee",
  "ecommerce-business": "a small business packing station with cardboard boxes, laptop showing an abstract storefront dashboard, tape and labels, warm light",
  "hosting-web": "a minimalist server room corridor with soft blue and warm light bokeh, shallow depth of field",
  "mobile-apps": "a smartphone on a clean desk showing a colorful abstract app interface, blurred bright background, morning light",
  "tech-guides": "a bright tidy home office desk with laptop, notebook and coffee, soft morning window light, minimalist",
  "open-source": "a laptop with code on screen in a bright community workspace, plants, warm sunlight, collaborative feel",
};

function visualFor(article) {
  const base = TOPIC_VISUALS[article.topic] || TOPIC_VISUALS["tech-guides"];
  return base;
}

function coverPrompt(article) {
  return `${visualFor(article)}. Wide 16:9 composition with copy space. ${STYLE}`;
}

function inlinePrompt(article, sectionIndex) {
  const section = article.sections[sectionIndex];
  const heading = section?.h || article.title;
  return `Detail photograph illustrating the concept "${heading}" in the context of ${visualFor(article)}. Close-up detail shot, different angle from a wide establishing shot. ${STYLE}`;
}

async function generateImage(prompt, outPath) {
  for (const key of API_KEYS) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseModalities: ["IMAGE"], imageConfig: { aspectRatio: "16:9" } },
        }),
        signal: AbortSignal.timeout(120_000),
      });
      const data = await res.json();
      if (data.error) {
        const msg = String(data.error.message || "");
        if (/quota|billing|RATE/i.test(msg)) {
          console.error(`  quota exhausted - enable billing on the Gemini key (AI Studio > Settings > Plan). Details: ${msg.slice(0, 140)}`);
          return "quota";
        }
        console.error(`  api error: ${msg.slice(0, 140)}`);
        continue;
      }
      const part = (data.candidates?.[0]?.content?.parts || []).find((p) => p.inlineData);
      if (!part) continue;
      fs.writeFileSync(outPath, Buffer.from(part.inlineData.data, "base64"));
      return "ok";
    } catch (e) {
      console.error(`  fetch error: ${String(e).slice(0, 120)}`);
    }
  }
  return "fail";
}

async function main() {
  if (!API_KEYS.length) {
    console.log("GEMINI_API_KEY(S) not set - skipping image generation.");
    return;
  }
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
        jobs.push({ out: path.join(IMG_DIR, `${article.slug}-inline-${idx}.jpg`), prompt: inlinePrompt(article, idx), label: `inline-${idx}` });
      }
    }

    for (const job of jobs) {
      if (!FORCE && fs.existsSync(job.out)) { skipped++; continue; }
      console.log(`generating ${job.label}: ${article.slug}`);
      const result = await generateImage(job.prompt, job.out);
      if (result === "ok") { made++; console.log(`  ok - ${job.out}`); }
      else if (result === "quota") { quotaStop = true; break; }
      else failed++;
      // Gentle pacing - image endpoints are rate-limited per minute.
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
  console.log(`done: ${made} images generated, ${skipped} already existed, ${failed} failed${quotaStop ? " - stopped on quota" : ""}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
