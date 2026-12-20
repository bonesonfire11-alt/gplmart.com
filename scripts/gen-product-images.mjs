// Generates branded SVG product covers for every store item.
// Software covers use brand-evocative color schemes (not logos/trademarks).
// Digital products get type-specific artwork: books, spreadsheets, swipe files, templates.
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
  kind: p.category,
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

// ---------- brand-evocative colors (first match wins) ----------
const BRANDS = [
  ["netflix", "#e50914", "#221f1f"],
  ["prime-video", "#00a8e1", "#0f171e"],
  ["zee5", "#8230c6", "#1c0e2a"],
  ["sonyliv", "#1e5fbd", "#0a1f5c"],
  ["hotstar", "#1f80e0", "#091e42"],
  ["voot", "#f47521", "#7a2a00"],
  ["mx-player", "#3b9dff", "#062a52"],
  ["discovery", "#2175d9", "#13294b"],
  ["hoichoi", "#df0a3f", "#4a0415"],
  ["alt-balaji", "#00b9f1", "#01334a"],
  ["lionsgate", "#f36f21", "#571e04"],
  ["spotify", "#1db954", "#191414"],
  ["apple-music", "#fc3c44", "#7a0e14"],
  ["youtube", "#ff0000", "#282828"],
  ["amazon-music", "#25d1da", "#232f3e"],
  ["gaana", "#e72c30", "#571013"],
  ["jiosaavn", "#2bc5b4", "#084f45"],
  ["hungama", "#e3105a", "#4d051f"],
  ["soundcloud", "#ff5500", "#331100"],
  ["xbox", "#107c10", "#052e05"],
  ["game-pass", "#107c10", "#052e05"],
  ["ps-plus", "#0070d1", "#00214a"],
  ["playstation", "#0070d1", "#00214a"],
  ["nintendo", "#e60012", "#4d0006"],
  ["ea-play", "#ff4747", "#1a1a1a"],
  ["ubisoft", "#006eff", "#0e1528"],
  ["duolingo", "#58cc02", "#235390"],
  ["coursera", "#0056d2", "#001a4a"],
  ["skillshare", "#00d98c", "#002333"],
  ["masterclass", "#c74b34", "#1a1a1a"],
  ["headspace", "#f47d31", "#7a3500"],
  ["calm", "#3d58a1", "#141f4a"],
  ["windows", "#0078d4", "#003366"],
  ["office", "#d83b01", "#741e00"],
  ["ms-office", "#d83b01", "#741e00"],
  ["ms-project", "#31752f", "#0f3313"],
  ["ms-visio", "#3955a3", "#14224a"],
  ["canva", "#7d2ae8", "#00c4cc"],
  ["figma", "#a259ff", "#1abcfe"],
  ["photoshop", "#31a8ff", "#001e36"],
  ["illustrator", "#ff9a00", "#331900"],
  ["indesign", "#ff3366", "#49021f"],
  ["premiere", "#9999ff", "#00005b"],
  ["adobe", "#fa0f00", "#3d0500"],
  ["acrobat", "#ec1c24", "#4a0608"],
  ["chatgpt", "#10a37f", "#053e30"],
  ["perplexity", "#20b8cd", "#0a3942"],
  ["midjourney", "#8b5cf6", "#1f1f2e"],
  ["github", "#6e40c9", "#24292f"],
  ["cursor", "#111111", "#444444"],
  ["jetbrains", "#fe2857", "#ff8100"],
  ["intellij", "#fe2857", "#3d0d1f"],
  ["pycharm", "#21d789", "#143d2b"],
  ["webstorm", "#07c3f2", "#0a3340"],
  ["goland", "#3d62f5", "#101d4a"],
  ["rider", "#dd1265", "#3d0a1e"],
  ["clion", "#22d88f", "#0c3d28"],
  ["phpstorm", "#b345f1", "#2d0d3d"],
  ["rubymine", "#f53d6b", "#3d0e1c"],
  ["datagrip", "#9775f8", "#241a4a"],
  ["visual-studio", "#68217a", "#2a0b33"],
  ["filmora", "#07c1f5", "#0a3d4d"],
  ["capcut", "#000000", "#333333"],
  ["nordvpn", "#4687ff", "#0a1e3f"],
  ["expressvpn", "#da3940", "#1a1a2e"],
  ["surfshark", "#1ebbb4", "#0e2a47"],
  ["proton", "#6d4aff", "#1c1b24"],
  ["cyberghost", "#ffcc00", "#4d3d00"],
  ["kaspersky", "#006e54", "#00291f"],
  ["norton", "#e8b400", "#1a1a1a"],
  ["mcafee", "#c01818", "#3d0606"],
  ["bitdefender", "#ed1c24", "#1a1a1a"],
  ["quickheal", "#ed1c24", "#4d0707"],
  ["malwarebytes", "#0d8ce9", "#0a2a4a"],
  ["idm", "#3d7edb", "#101f3d"],
  ["ccleaner", "#d24a43", "#401513"],
  ["steam", "#1b2838", "#66c0f4"],
  ["sublime", "#ff9800", "#4d2e00"],
  ["suno", "#7c5cff", "#1c1440"],
  ["murf", "#4a6cf7", "#101c4d"],
  ["fliki", "#f5515f", "#3d1017"],
  ["elevenlabs", "#111111", "#444444"],
  ["dropbox", "#0061ff", "#001e4d"],
  ["pcloud", "#1db56f", "#09331f"],
  ["google-one", "#4285f4", "#34a853"],
  ["onedrive", "#0364b8", "#001f3d"],
  ["icloud", "#3693f3", "#0a2e52"],
  ["grammarly", "#15c39a", "#054d3d"],
  ["1password", "#0572ec", "#0a2a52"],
  ["notion", "#111111", "#444444"],
];

const PALETTES = {
  "Streaming & OTT": ["#e11d48", "#f97316"],
  "Music & Audio": ["#8b5cf6", "#ec4899"],
  "Games & Learning": ["#16a34a", "#0ea5e9"],
  "Developer & Server": ["#334155", "#0ea5e9"],
  "Utilities & Tools": ["#65a30d", "#0d9488"],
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

function brandColors(slug, category) {
  for (const [key, c1, c2] of BRANDS) {
    if (slug.includes(key)) return [c1, c2];
  }
  return PALETTES[category] ?? PALETTES.Other;
}

const STOP = new Set(["pro", "plus", "premium", "the", "a", "an", "and", "for", "with", "by", "inc", "co", "ltd", "kit", "pack", "rs"]);
function monogram(name) {
  const words = name.replace(/[^a-zA-Z0-9\s&-]/g, " ").split(/\s+/).filter(Boolean);
  const sig = words.filter((w) => !STOP.has(w.toLowerCase()) && w.length > 1 && !/^\d/.test(w));
  const src = sig.length ? sig : words;
  let letters = src.slice(0, 2).map((w) => w[0].toUpperCase());
  if (letters.length === 1) letters.push(words.find((w) => w[0] !== letters[0])?.[0]?.toUpperCase() ?? "M");
  return letters.join("").slice(0, 2);
}

function wrap(text, max, maxLines = 2) {
  const words = text.split(/\s+/);
  const lines = [""];
  for (const w of words) {
    const cur = lines[lines.length - 1];
    if ((cur + " " + w).trim().length <= max) lines[lines.length - 1] = (cur + " " + w).trim();
    else if (lines.length < maxLines) lines.push(w);
    else break;
  }
  return lines.filter(Boolean);
}
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function texture() {
  return `
<rect width="640" height="400" fill="url(#bg)"/>
<rect width="640" height="400" fill="url(#glow)"/>
<g opacity="0.10" stroke="#ffffff" stroke-width="1.5">
${Array.from({ length: 9 }, (_, i) => `<line x1="${i * 80}" y1="0" x2="${i * 80 - 120}" y2="400"/>`).join("\n")}
</g>
<circle cx="540" cy="330" r="130" fill="none" stroke="#ffffff" stroke-opacity="0.14" stroke-width="2"/>
<circle cx="90" cy="60" r="90" fill="none" stroke="#ffffff" stroke-opacity="0.10" stroke-width="2"/>`;
}

function defs(c1, c2) {
  return `<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
<linearGradient id="icon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0.28"/><stop offset="1" stop-color="#ffffff" stop-opacity="0.05"/></linearGradient>
<linearGradient id="cover" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0.14"/><stop offset="1" stop-color="#000000" stop-opacity="0.18"/></linearGradient>
<radialGradient id="glow" cx="0.85" cy="0.15" r="0.9"><stop offset="0" stop-color="#ffffff" stop-opacity="0.22"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
<filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#000000" flood-opacity="0.35"/></filter>
</defs>`;
}

function brandmark() {
  return `<text x="28" y="38" font-family="Arial,Helvetica,sans-serif" font-size="16" font-weight="800" letter-spacing="2" fill="#ffffff" fill-opacity="0.9">GPLMART</text>`;
}

// ---------- software cover: app-icon monogram ----------
function softwareCover({ slug, name, tagline, category }) {
  const [c1, c2] = brandColors(slug, category);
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
${defs(c1, c2)}
${texture()}
<g filter="url(#shadow)">
<rect x="70" y="110" width="190" height="190" rx="44" fill="url(#icon)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/>
<rect x="94" y="134" width="142" height="142" rx="32" fill="#ffffff" fill-opacity="0.12"/>
<text x="165" y="228" font-family="Arial,Helvetica,sans-serif" font-size="72" font-weight="800" fill="#ffffff" text-anchor="middle" letter-spacing="1">${esc(mono)}</text>
</g>
${titleEls}
<text x="${titleX}" y="${subY}" font-family="Arial,Helvetica,sans-serif" font-size="17" font-weight="600" fill="#ffffff" fill-opacity="0.75">${esc(taglineShort)}</text>
<text x="${titleX}" y="${subY + 34}" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="700" letter-spacing="3" fill="#ffffff" fill-opacity="0.55">${esc(category.toUpperCase())}</text>
${brandmark()}
</svg>`;
}

// ---------- digital product covers, type-specific ----------

function bookCover({ slug, name, category }) {
  const [c1, c2] = brandColors(slug, category);
  // Book mockup: spine + cover + page edges, title on the cover
  const bookTitle = wrap(name.replace(/^(The )/, ""), 12, 4);
  const coverLines = bookTitle
    .map(
      (l, i) =>
        `<text x="195" y="${138 + i * 24}" font-family="Arial,Helvetica,sans-serif" font-size="16" font-weight="800" fill="#ffffff" text-anchor="middle">${esc(l)}</text>`,
    )
    .join("");
  const titleLines = wrap(name, 30, 3);
  const maxChars = Math.max(...titleLines.map((l) => l.length), 1);
  const titleSize = Math.max(18, Math.min(30, Math.floor(300 / (maxChars * 0.56))));
  const titleEls = titleLines
    .map(
      (l, i) =>
        `<text x="330" y="${150 + i * (titleSize + 6)}" font-family="Arial,Helvetica,sans-serif" font-size="${titleSize}" font-weight="800" fill="#ffffff" letter-spacing="-0.5">${esc(l)}</text>`,
    )
    .join("");
  const subY = 150 + titleLines.length * (titleSize + 6) + 22;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
${defs(c1, c2)}
${texture()}
<g filter="url(#shadow)">
<rect x="262" y="78" width="14" height="252" rx="2" fill="#ffffff" fill-opacity="0.85"/>
<rect x="257" y="78" width="5" height="252" fill="#ffffff" fill-opacity="0.45"/>
<rect x="118" y="74" width="148" height="256" rx="4" fill="${c1}" stroke="#000000" stroke-opacity="0.35" stroke-width="1.5"/>
<rect x="118" y="74" width="148" height="256" rx="4" fill="url(#cover)"/>
<rect x="118" y="74" width="10" height="256" fill="#000000" fill-opacity="0.3"/>
<rect x="138" y="96" width="108" height="2.5" fill="#ffffff" fill-opacity="0.6"/>
${coverLines}
<rect x="160" y="${128 + bookTitle.length * 24}" width="70" height="2.5" fill="#ffffff" fill-opacity="0.6"/>
<text x="195" y="318" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" letter-spacing="2" fill="#ffffff" fill-opacity="0.8" text-anchor="middle">GPLMART PRESS</text>
</g>
${titleEls}
<text x="330" y="${subY}" font-family="Arial,Helvetica,sans-serif" font-size="15" font-weight="600" fill="#ffffff" fill-opacity="0.75">PDF download - resell rights included</text>
<text x="330" y="${subY + 32}" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="700" letter-spacing="3" fill="#ffffff" fill-opacity="0.55">EBOOK</text>
${brandmark()}
</svg>`;
}

function sheetCover({ slug, name, tagline, category }) {
  const [c1, c2] = brandColors(slug, category);
  const mono = monogram(name);
  const lines = wrap(name, 26);
  const maxChars = Math.max(...lines.map((l) => l.length), 1);
  const titleSize = Math.max(20, Math.min(32, Math.floor(300 / (maxChars * 0.56))));
  const titleEls = lines
    .map(
      (l, i) =>
        `<text x="330" y="${195 + i * (titleSize + 6)}" font-family="Arial,Helvetica,sans-serif" font-size="${titleSize}" font-weight="800" fill="#ffffff" letter-spacing="-0.5">${esc(l)}</text>`,
    )
    .join("");
  const subY = 195 + lines.length * (titleSize + 6) + 20;
  // spreadsheet grid motif
  const rows = Array.from({ length: 5 }, (_, r) =>
    Array.from({ length: 3 }, (_, c) => `<rect x="${86 + c * 48}" y="${132 + r * 30}" width="44" height="26" rx="3" fill="#ffffff" fill-opacity="${r === 0 ? 0.4 : c === 0 ? 0.3 : 0.16}"/>`).join(""),
  ).join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
${defs(c1, c2)}
${texture()}
<g filter="url(#shadow)">
<rect x="70" y="110" width="190" height="190" rx="24" fill="url(#icon)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/>
${rows}
<text x="165" y="305" font-family="Arial,Helvetica,sans-serif" font-size="22" font-weight="800" fill="#ffffff" text-anchor="middle">${esc(mono)}</text>
</g>
${titleEls}
<text x="330" y="${subY}" font-family="Arial,Helvetica,sans-serif" font-size="15" font-weight="600" fill="#ffffff" fill-opacity="0.75">${esc(tagline.slice(0, 44))}</text>
<text x="330" y="${subY + 32}" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="700" letter-spacing="3" fill="#ffffff" fill-opacity="0.55">${esc(category.toUpperCase())}</text>
${brandmark()}
</svg>`;
}

function stackCover({ slug, name, tagline, category, motif }) {
  const [c1, c2] = brandColors(slug, category);
  const mono = monogram(name);
  const lines = wrap(name, 26);
  const maxChars = Math.max(...lines.map((l) => l.length), 1);
  const titleSize = Math.max(20, Math.min(32, Math.floor(300 / (maxChars * 0.56))));
  const titleEls = lines
    .map(
      (l, i) =>
        `<text x="330" y="${195 + i * (titleSize + 6)}" font-family="Arial,Helvetica,sans-serif" font-size="${titleSize}" font-weight="800" fill="#ffffff" letter-spacing="-0.5">${esc(l)}</text>`,
    )
    .join("");
  const subY = 195 + lines.length * (titleSize + 6) + 20;

  const motifs = {
    // swipe file: stacked cards
    cards: `<rect x="95" y="135" width="150" height="95" rx="12" fill="#ffffff" fill-opacity="0.14" transform="rotate(-6 170 182)"/>
<rect x="85" y="150" width="150" height="95" rx="12" fill="#ffffff" fill-opacity="0.22" transform="rotate(3 160 197)"/>
<rect x="95" y="165" width="150" height="95" rx="12" fill="url(#icon)" stroke="#ffffff" stroke-opacity="0.4" stroke-width="2"/>
<text x="170" y="222" font-family="Arial,Helvetica,sans-serif" font-size="44" font-weight="800" fill="#ffffff" text-anchor="middle">${esc(mono)}</text>`,
    // template kit: browser window
    window: `<rect x="85" y="125" width="170" height="135" rx="12" fill="url(#icon)" stroke="#ffffff" stroke-opacity="0.4" stroke-width="2"/>
<rect x="85" y="125" width="170" height="24" rx="12" fill="#ffffff" fill-opacity="0.18"/>
<circle cx="101" cy="137" r="4" fill="#ffffff" fill-opacity="0.7"/><circle cx="115" cy="137" r="4" fill="#ffffff" fill-opacity="0.5"/><circle cx="129" cy="137" r="4" fill="#ffffff" fill-opacity="0.3"/>
<rect x="101" y="164" width="90" height="12" rx="4" fill="#ffffff" fill-opacity="0.35"/>
<rect x="101" y="186" width="138" height="8" rx="3" fill="#ffffff" fill-opacity="0.22"/>
<rect x="101" y="202" width="118" height="8" rx="3" fill="#ffffff" fill-opacity="0.22"/>
<rect x="101" y="224" width="52" height="16" rx="8" fill="#ffffff" fill-opacity="0.45"/>
<text x="222" y="240" font-family="Arial,Helvetica,sans-serif" font-size="18" font-weight="800" fill="#ffffff" text-anchor="middle" opacity="0.9">${esc(mono)}</text>`,
    // skill pack: sparkles/diamonds
    sparkle: `<g filter="url(#shadow)"><rect x="95" y="125" width="150" height="150" rx="28" fill="url(#icon)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/></g>
<path d="M170 155 L180 190 L215 200 L180 210 L170 245 L160 210 L125 200 L160 190 Z" fill="#ffffff" fill-opacity="0.9"/>
<path d="M215 150 L219 165 L234 169 L219 173 L215 188 L211 173 L196 169 L211 165 Z" fill="#ffffff" fill-opacity="0.55"/>
<path d="M125 225 L128 237 L140 240 L128 243 L125 255 L122 243 L110 240 L122 237 Z" fill="#ffffff" fill-opacity="0.4"/>
<text x="170" y="296" font-family="Arial,Helvetica,sans-serif" font-size="16" font-weight="800" fill="#ffffff" text-anchor="middle" opacity="0.9">${esc(mono)}</text>`,
    // bundle: stacked layers
    layers: `<rect x="95" y="150" width="150" height="110" rx="14" fill="url(#icon)" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2"/>
<rect x="105" y="135" width="130" height="110" rx="14" fill="#ffffff" fill-opacity="0.12"/>
<rect x="115" y="120" width="110" height="110" rx="14" fill="#ffffff" fill-opacity="0.08"/>
<text x="170" y="222" font-family="Arial,Helvetica,sans-serif" font-size="46" font-weight="800" fill="#ffffff" text-anchor="middle">${esc(mono)}</text>`,
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
${defs(c1, c2)}
${texture()}
<g filter="url(#shadow)">
${motifs[motif] ?? motifs.cards}
</g>
${titleEls}
<text x="330" y="${subY}" font-family="Arial,Helvetica,sans-serif" font-size="15" font-weight="600" fill="#ffffff" fill-opacity="0.75">${esc(tagline.slice(0, 44))}</text>
<text x="330" y="${subY + 32}" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="700" letter-spacing="3" fill="#ffffff" fill-opacity="0.55">${esc(category.toUpperCase())}</text>
${brandmark()}
</svg>`;
}

function productCover(p) {
  if (p.kind === "ebook") return bookCover(p);
  if (p.kind === "spreadsheet-pack") return sheetCover(p);
  if (p.kind === "swipe-file") return stackCover({ ...p, motif: "cards" });
  if (p.kind === "template-pack") return stackCover({ ...p, motif: "window" });
  if (p.kind === "skill-pack") return stackCover({ ...p, motif: "sparkle" });
  if (p.kind === "bundle") return stackCover({ ...p, motif: "layers" });
  return stackCover({ ...p, motif: "cards" });
}

let n = 0;
for (const p of software) {
  fs.writeFileSync(path.join(OUT, `${p.slug}.svg`), softwareCover(p));
  n++;
}
for (const p of products) {
  fs.writeFileSync(path.join(OUT, `${p.slug}.svg`), productCover(p));
  n++;
}
console.log(`wrote ${n} covers (${software.length} software, ${products.length} products)`);
