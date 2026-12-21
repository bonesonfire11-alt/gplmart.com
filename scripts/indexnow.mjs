#!/usr/bin/env node
/**
 * IndexNow ping - tells Bing (and other participating engines) about new
 * articles the moment they publish, instead of waiting for the next crawl.
 * Reads article-report.json (written by generate-articles.mjs) for the slugs
 * generated in this run. No-op when nothing was generated.
 *
 * Key verification file: public/<INDEXNOW_KEY>.txt must exist at the domain root.
 */
import fs from "node:fs";

const KEY = process.env.INDEXNOW_KEY || "25773f794e2c8acf5e634073cd6def87";
const HOST = "gplmart.com";
const BASE = `https://${HOST}`;

async function main() {
  if (!fs.existsSync("article-report.json")) {
    console.log("no article report - nothing to ping");
    return;
  }
  const report = JSON.parse(fs.readFileSync("article-report.json", "utf8"));
  const slugs = (report.detail?.generated || []).map((g) => g.slug).filter(Boolean);
  if (!slugs.length) {
    console.log("no new articles this run - nothing to ping");
    return;
  }
  const urlList = slugs.map((s) => `${BASE}/blog/${s}`);
  // Ping the topic hubs too - their content changed with the new articles.
  urlList.push(`${BASE}/blog`, `${BASE}/`);

  const body = {
    host: HOST,
    key: KEY,
    keyLocation: `${BASE}/${KEY}.txt`,
    urlList,
  };
  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15_000),
    });
    console.log(`indexnow: pinged ${urlList.length} urls - status ${res.status} (200/202 = accepted)`);
  } catch (e) {
    console.log("indexnow ping failed (non-fatal):", String(e).slice(0, 120));
  }
}

main();
