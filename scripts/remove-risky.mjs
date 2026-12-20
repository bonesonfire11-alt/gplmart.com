// One-shot: removes risky license-key resale items (Microsoft OS/Office,
// Adobe, JetBrains, Visual Studio) from the software catalog.
import fs from "node:fs";

const REMOVE = [
  "windows-11-pro-key", "windows-10-pro-key", "windows-11-home-key", "windows-server-2022",
  "office-2021-perpetual", "ms-office-365-1yr", "ms-project-2021", "ms-visio-2021",
  "visual-studio-professional-1yr",
  "jetbrains-all-products-1yr", "intellij-idea-ultimate-1yr", "pycharm-professional-1yr",
  "webstorm-1yr", "goland-1yr", "rider-1yr", "clion-1yr", "phpstorm-1yr", "rubymine-1yr", "datagrip-1yr",
  "adobe-premiere-pro-1yr", "adobe-photoshop-1yr", "adobe-illustrator-1yr", "adobe-indesign-1yr",
  "adobe-acrobat-pro-1yr",
];

let src = fs.readFileSync("lib/software-data.ts", "utf8");
let removed = 0;
const missing = [];
for (const slug of REMOVE) {
  const re = new RegExp("\\s*\\{\\s*\n\\s*slug: \"" + slug + "\"[\\s\\S]*?\n  \\},\n");
  if (re.test(src)) {
    src = src.replace(re, "\n");
    removed++;
  } else {
    missing.push(slug);
  }
}
fs.writeFileSync("lib/software-data.ts", src);
console.log("removed", removed, "missing", missing);
console.log("remaining slugs:", (src.match(/slug: "/g) || []).length);

for (const slug of REMOVE) {
  const f = `public/img/products/${slug}.svg`;
  if (fs.existsSync(fs.existsSync(f) ? f : "")) fs.unlinkSync(f);
}
console.log("covers cleaned");
