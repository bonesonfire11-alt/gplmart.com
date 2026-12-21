#!/usr/bin/env node
/**
 * GPLMart logo candidates via Cloudflare Workers AI (FLUX).
 * Generates pictorial marks only - AI models cannot render legible text,
 * so the wordmark stays typographic in the header (the publication pattern).
 * Candidates land in assets/logo-candidates/ for review.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const MODEL = "@cf/black-forest-labs/flux-1-schnell";
const OUT_DIR = "assets/logo-candidates";

// Brand: light paper background, Google-blue accent #1a73e8, mint #188038.
// Style anchors: flat vector, geometric, minimal - the app-icon tile format
// needs no transparency and works for header, favicon and social avatars.
const CONCEPTS_R2 = [
  {
    "name": "g-lens",
    "prompt": "Flat vector logo icon: a bold uppercase letter G cleverly formed by a magnifying glass - the circular part of the G is the lens rim and the horizontal bar of the G extends into the magnifier handle, vivid blue (#1a73e8) flat shapes on pure white background, minimal geometric branding, thick clean vector shapes, crisp edges, centered composition filling most of the frame, no other text, no other letters"
  },
  {
    "name": "lens-check-v2",
    "prompt": "Flat vector logo icon filling the entire frame: large magnifying glass with thick rim, inside the lens a single bold solid blue checkmark, clean minimal flat vector style, vivid blue (#1a73e8) and one mint green accent, pure white background, perfectly centered symmetrical composition, professional software review publication branding, no text, no letters, crisp edges"
  },
  {
    "name": "quote-star",
    "prompt": "Flat vector logo icon: bold geometric speech bubble shape with a clean five-pointed star cut out of its center in negative space, vivid blue (#1a73e8) bubble on pure white background, minimal modern editorial review branding, thick flat vector shapes, crisp edges, centered composition filling most of the frame, no text, no letters"
  }
];
const CONCEPTS = process.argv.includes("--round2") ? CONCEPTS_R2 : [
  {
    name: "lens-check",
    prompt: "Flat vector logo icon, app icon design: a magnifying glass lens merged with a bold checkmark inside the lens circle, geometric minimal style, vivid blue (#1a73e8) and green accents on deep navy rounded square background, thick clean shapes, no text, no letters, professional tech publication branding, crisp edges, centered composition, high contrast",
  },
  {
    name: "paper-star",
    prompt: "Flat vector logo icon, app icon design: minimal geometric newspaper page with folded corner, a five-pointed star centered on the page, vivid blue (#1a73e8) page on white rounded square background with subtle light gray border, modern editorial branding, thick clean shapes, no text, no letters, crisp edges, centered composition",
  },
  {
    name: "bolt-g",
    prompt: "Flat vector logo icon, app icon design: abstract geometric lightning bolt shape forming a circular dynamic emblem, vivid blue (#1a73e8) gradient shapes on deep dark navy rounded square background, energetic minimal tech branding, bold thick shapes, no text, no letters, crisp edges, centered composition, high contrast",
  },
  {
    name: "shield-score",
    prompt: "Flat vector logo icon, app icon design: minimal geometric shield shape with a horizontal gauge meter arc inside showing a high score, vivid blue (#1a73e8) and mint green on white rounded square background, trust and review branding, thick clean flat shapes, no text, no letters, crisp edges, centered composition",
  },
];

function readWranglerToken() {
  try {
    const dir = path.join(process.env.USERPROFILE || process.env.HOME, ".wrangler", "config");
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith(".toml")) continue;
      const txt = fs.readFileSync(path.join(dir, f), "utf8");
      const token = txt.match(/oauth_token\s*=\s*"([^"]+)"/)?.[1];
      const exp = txt.match(/expiration_time\s*=\s*"([^"]+)"/)?.[1];
      if (token) return { token, expired: exp ? new Date(exp) < new Date() : false };
    }
  } catch {}
  return null;
}

async function resolveAuthChain() {
  const chain = [];
  if (process.env.CF_API_TOKEN && process.env.CF_ACCOUNT_ID) {
    chain.push({ token: process.env.CF_API_TOKEN, account: process.env.CF_ACCOUNT_ID, label: "primary" });
  }
  if (process.env.CF_API_TOKEN_2 && process.env.CF_ACCOUNT_ID_2) {
    chain.push({ token: process.env.CF_API_TOKEN_2, account: process.env.CF_ACCOUNT_ID_2, label: "secondary" });
  }
  const creds = readWranglerToken();
  if (creds) {
    const account = process.env.CF_ACCOUNT_ID_FALLBACK || "551d3e17731b014c17c698dcbe23ea54";
    if (!chain.some((c) => c.account === account)) {
      chain.push({ token: creds.token, account, label: "wrangler-fallback" });
    }
  }
  return chain;
}

async function generateOne(prompt, outPath, auth) {
  try {
    const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${auth.account}/ai/run/${MODEL}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${auth.token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, steps: 4 }),
      signal: AbortSignal.timeout(180_000),
    });
    if (!res.ok) {
      console.error(`  cf ${res.status} on ${auth.label}: ${(await res.text()).slice(0, 100)}`);
      return res.status === 429 ? "quota" : "fail";
    }
    const data = await res.json();
    const b64 = data.result?.image;
    if (!b64) return "fail";
    await sharp(Buffer.from(b64, "base64"))
      .resize(1024, 1024, { fit: "cover" })
      .png()
      .toFile(outPath);
    return "ok";
  } catch (e) {
    console.error(`  error: ${String(e).slice(0, 100)}`);
    return "fail";
  }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const chain = await resolveAuthChain();
  if (!chain.length) {
    console.error("no Cloudflare auth available");
    process.exit(1);
  }
  console.log(`auth chain: ${chain.map((c) => c.label).join(" -> ")}`);
  let pos = 0;
  const only = process.argv.slice(2).find((a) => !a.startsWith("--")); // optional: single concept by name
  for (const concept of CONCEPTS) {
    if (only && concept.name !== only) continue;
    const out = path.join(OUT_DIR, `${concept.name}.png`);
    if (fs.existsSync(out) && !process.argv.includes("--force")) {
      console.log(`skip ${concept.name} (exists - use --force to regenerate)`);
      continue;
    }
    let result = "fail";
    while (pos < chain.length) {
      result = await generateOne(concept.prompt, out, chain[pos]);
      if (result === "quota") {
        console.log(`  quota exhausted on ${chain[pos].label}, failing over`);
        pos++;
        continue;
      }
      break;
    }
    console.log(`${concept.name}: ${result}`);
  }
}

main();
