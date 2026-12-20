// Generates branded SVG product covers for every store item.
// Software: parsed from lib/software-data.ts. Digital products: products/catalog.json.
import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "public", "img", "products");
fs.mkdirSync(OUT, { recursive: true });

// ---------- inputs ----------
const swSrc = fs.readFileSync(path.join(process.cwd(), "lib", "software-data.ts"), "utf8");
const software = [];
for (const m of swSrc.matchAll(/\{\s*slug:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*tagline:\s*"([^"]+)",([\s\S]*?)\},/g)) {
  const cat = m[4].match(/category:\s*"([^"]+)"/)?.[1] ?? "Other";
  software.push({ slug: m[1], name: m[2], tagline: m[3], category: cat });
}
const catalog = JSON.parse(fs.readFileSync(path.join(process.cwd(), "products", "catalog.json"), "utf8"));
const products = catalog.items.map((p) => ({
  slug: p.slug,
  name: p.title,
  tagline: p.short ?? p.description.slice(0, 80),
  category: catLabel(p.category),
}));
function catLabel(c) {
  return (
    {
      bundle: "Mega Bundle",
      "skill-pack": "AI Skill",
      ebook: "Ebook",
      "spreadsheet-pack": "Spreadsheet",
      "swipe-file": "Swipe File",
      "template-pack": "Template Kit",
    }[c] ?? c
  );
}

// ---------- palette ----------
const PALETTES = {
  "Streaming & OTT": ["#e11d48", "#f97316"],
  "Music & Audio": ["#8b5cf6", "#ec4899"],
  "Games & Learning": ["#16a34a", "#0ea5e9"],
  "Developer & Server": ["#334155", "#0ea5e9"],
  "Utilities & Tools": ["#65a30d", "#0d9488"],
  "Gift Cards": ["#f59e0b", "#e11d48"],
  "Video & Photo": ["#7c3aed", "#db2777"],
  "Design & Docs": ["#ec4899", "#f97316"],
  "Office & OS": ["#2563eb", "#0ea5e9"],
  "VPN & Security": ["#059669", "#14b8a6"],
  "AI Tools": ["#d97706", "#dc2626"],
  "PDF & Productivity": ["#dc2626", "#f59e0b"],
  "Storage & Cloud": ["#0284c7", "#6366f1"],
  "Mega Bundle": ["#4f46e5", "#9333ea"],
  "AI Skill": ["#0891b2", "#4f46e5"],
  Ebook: ["#b45309", "#dc2626"],
  Spreadsheet: ["#16a34a", "#0d9488"],
  "Swipe File": ["#c026d3", "#db2777"],
  "Template Kit": ["#475569", "#0ea5e9"],
  Other: ["#475569", "#64748b"],
};

const STOP = new Set(["pro", "plus", "premium", "the", "a", "an", "and", "for", "with", "by", "inc", "co", "ltd", "kit", "pack"]);
function monogram(name) {
  const words = name.replace(/[^a-zA-Z0-9\s&-]/g, " ").split(/\s+/).filter(Boolean);
  const sig = words.filter((w) => !STOP.has(w.toLowerCase()) && w.length > 1);
  const src = sig.length ? sig : words;
  let letters = src.slice(0, 2).map((w) => w[0].toUpperCase());
  if (letters.length === 1) letters.push(words.find((w) => w[0] !== letters[0])?.[0]?.toUpperCase() ?? "M");
  return letters.join("").slice(0, 2);
}

function wrap(text, max) {
  const words = text.split(/\s+/);
  const lines = [""];
  for (const w of words) {
    const cur = lines[lines.length - 1];
    if ((cur + " " + w).trim().length <= max) lines[lines.length - 1] = (cur + " " + w).trim();
    else if (lines.length < 2) lines.push(w);
    else break;
  }
  return lines.filter(Boolean);
}
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function cover({ name, tagline, category }) {
  const [c1, c2] = PALETTES[category] ?? PALETTES.Other;
  const mono = monogram(name);
  const lines = wrap(name, 26);
  const maxChars = Math.max(...lines.map((l) => l.length), 1);
  const titleSize = Math.max(20, Math.min(34, Math.floor(290 / (maxChars * 0.56))));
  const titleX = 312;
  const taglineShort = tagline.length > 38 ? tagline.slice(0, 38).replace(/\s+\S*$/, "") + "…" : tagline;

  const titleEls = lines
    .map(
      (l, i) =>
        `<text x="${titleX}" y="${205 + i * (titleSize + 6)}" font-family="Arial,Helvetica,sans-serif" font-size="${titleSize}" font-weight="800" fill="#ffffff" letter-spacing="-0.5">${esc(l)}</text>`,
    )
    .join("");
  const subY = 205 + lines.length * (titleSize + 6) + 20;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
<linearGradient id="icon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0.28"/><stop offset="1" stop-color="#ffffff" stop-opacity="0.05"/></linearGradient>
<radialGradient id="glow" cx="0.85" cy="0.15" r="0.9"><stop offset="0" stop-color="#ffffff" stop-opacity="0.22"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
<filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#000000" flood-opacity="0.35"/></filter>
</defs>
<rect width="640" height="400" fill="url(#bg)"/>
<rect width="640" height="400" fill="url(#glow)"/>
<g opacity="0.10" stroke="#ffffff" stroke-width="1.5">
${Array.from({ length: 9 }, (_, i) => `<line x1="${i * 80}" y1="0" x2="${i * 80 - 120}" y2="400"/>`).join("\n")}
</g>
<circle cx="540" cy="330" r="130" fill="none" stroke="#ffffff" stroke-opacity="0.14" stroke-width="2"/>
<circle cx="90" cy="60" r="90" fill="none" stroke="#ffffff" stroke-opacity="0.10" stroke-width="2"/>
<g filter="url(#shadow)">
<rect x="70" y="110" width="190" height="190" rx="44" fill="url(#icon)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/>
<rect x="94" y="134" width="142" height="142" rx="32" fill="#ffffff" fill-opacity="0.12"/>
<text x="165" y="228" font-family="Arial,Helvetica,sans-serif" font-size="72" font-weight="800" fill="#ffffff" text-anchor="middle" letter-spacing="1">${esc(mono)}</text>
</g>
${titleEls}
<text x="${titleX}" y="${subY}" font-family="Arial,Helvetica,sans-serif" font-size="17" font-weight="600" fill="#ffffff" fill-opacity="0.75">${esc(taglineShort)}</text>
<text x="${titleX}" y="${subY + 34}" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="700" letter-spacing="3" fill="#ffffff" fill-opacity="0.55">${esc(category.toUpperCase())}</text>
<text x="28" y="38" font-family="Arial,Helvetica,sans-serif" font-size="16" font-weight="800" letter-spacing="2" fill="#ffffff" fill-opacity="0.9">GPLMART</text>
<rect x="556" y="352" width="56" height="24" rx="12" fill="#ffffff" fill-opacity="0.16"/>
<text x="584" y="369" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle">INR</text>
</svg>`;
}

let n = 0;
for (const p of [...software, ...products]) {
  fs.writeFileSync(path.join(OUT, `${p.slug}.svg`), cover(p));
  n++;
}
console.log(`wrote ${n} covers (${software.length} software, ${products.length} products)`);
