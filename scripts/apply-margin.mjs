// One-shot: applies the store profit margin to every pricePaise.
// Formula: cost * 1.15 rounded UP to the next Rs10, minus Re1 -> prices end in 9.
// Safe to re-run is NOT guaranteed - run once.
import fs from "node:fs";

const markup = (paise) => Math.ceil((paise * 1.15) / 1000) * 1000 - 100;

// 1. software-data.ts
const swPath = "lib/software-data.ts";
let sw = fs.readFileSync(swPath, "utf8");
let n = 0;
sw = sw.replace(/pricePaise: (\d+),/g, (_, p) => {
  n++;
  return `pricePaise: ${markup(Number(p))},`;
});
fs.writeFileSync(swPath, sw);

// 2. products/catalog.json
const cat = JSON.parse(fs.readFileSync("products/catalog.json", "utf8"));
for (const item of cat.items) {
  if (item.pricePaise) item.pricePaise = markup(item.pricePaise);
}
fs.writeFileSync("products/catalog.json", JSON.stringify(cat, null, 2) + "\n");

console.log(`marked up ${n} software prices + ${cat.items.filter((i) => i.pricePaise).length} catalog prices`);
