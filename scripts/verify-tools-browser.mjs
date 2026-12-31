// Registry-driven verification for every calculator, category page and tool link.
// Env: TOOLS_PORT (default 3100), TOOLS_BASE_URL (use an already running server),
// EXPECT_CALCULATORS (exact count), CHROME_PATH, TOOLS_REPORT (JSON output path).
import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runnerImport } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const load = async (file) => (await runnerImport(path.join(root, file), { root, configFile: false, logLevel: "error", resolve: { alias: { "@": root } } })).module;
const registry = await load("lib/tools/registry.ts");
const { runCalculator } = await load("lib/tools/calculations.ts");
const { calculators, calculatorUrl, activeCalculatorCategories, calculatorsByCategory } = registry;

const failures = [];
const check = (ok, message) => {
  if (!ok) failures.push(message);
  return ok;
};
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const expected = Number(process.env.EXPECT_CALCULATORS || 0);
if (expected) check(calculators.length === expected, `expected ${expected} calculators, registry has ${calculators.length}`);
check(registry.validateCalculatorRegistry().length === 0, `registry: ${registry.validateCalculatorRegistry().join("; ")}`);

const chromePath = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean).find((candidate) => fs.existsSync(candidate));
if (!chromePath) throw new Error("Chrome was not found. Set CHROME_PATH to a Chrome or Chromium executable.");

function portFree(port, host) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once("error", () => resolve(false));
    server.listen({ port, host }, () => server.close(() => resolve(true)));
  });
}

const children = [];
let baseUrl = process.env.TOOLS_BASE_URL?.replace(/\/$/, "");

async function startServer() {
  const port = Number(process.env.TOOLS_PORT || 3100);
  if (!(await portFree(port, "0.0.0.0")) || !(await portFree(port, "::"))) {
    throw new Error(`Port ${port} is already in use. Set TOOLS_PORT to a free port; this script never stops processes it did not start.`);
  }
  const server = spawn(process.execPath, [path.join(root, "node_modules/next/dist/bin/next"), "start", "-p", String(port)], { cwd: root, stdio: "ignore" });
  children.push(server);
  baseUrl = `http://localhost:${port}`;
  for (let i = 0; i < 120; i++) {
    if (server.exitCode !== null) throw new Error(`next start exited with code ${server.exitCode}. Run npm run build first.`);
    try {
      if ((await fetch(`${baseUrl}/tools`)).ok) return;
    } catch {}
    await sleep(250);
  }
  throw new Error("Server did not become ready");
}

const decode = (text) => text.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');

async function httpChecks(report) {
  const categories = activeCalculatorCategories();
  const toolPaths = calculators.map(calculatorUrl);
  const categoryPaths = categories.map((category) => `/tools/calculators/${category.slug}`);
  const pages = ["/tools", "/tools/calculators", ...categoryPaths, ...toolPaths];
  const links = new Map();
  const titles = new Map();
  const descriptions = new Map();

  for (const pagePath of pages) {
    const response = await fetch(baseUrl + pagePath);
    const html = await response.text();
    if (!check(response.status === 200, `${pagePath} returned ${response.status}`)) continue;
    const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
    const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
    const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "";
    check(title && !titles.has(title), `${pagePath} title missing or duplicates ${titles.get(title)}`);
    check(description && !descriptions.has(description), `${pagePath} description missing or duplicates ${descriptions.get(description)}`);
    titles.set(title, pagePath);
    descriptions.set(description, pagePath);
    check(canonical && new URL(canonical).pathname === pagePath, `${pagePath} canonical is ${canonical || "missing"}`);
    check((html.match(/<h1[\s>]/g) ?? []).length === 1, `${pagePath} must have exactly one h1`);
    check(!/<meta name="robots" content="[^"]*noindex/.test(html), `${pagePath} is noindex`);
    const types = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((match) => {
      try {
        const parsed = JSON.parse(match[1]);
        return (parsed["@graph"] ?? [parsed]).map((item) => item["@type"]);
      } catch {
        failures.push(`${pagePath} has invalid JSON-LD`);
        return [];
      }
    });
    if (toolPaths.includes(pagePath)) {
      for (const type of ["BreadcrumbList", "WebApplication", "FAQPage"]) check(types.includes(type), `${pagePath} lacks ${type} structured data`);
    }
    for (const match of html.matchAll(/<a\s[^>]*href="(\/[^"#?]*)/g)) if (!links.has(match[1])) links.set(match[1], pagePath);
  }

  for (const category of categories) {
    const categoryPath = `/tools/calculators/${category.slug}`;
    const html = await (await fetch(baseUrl + categoryPath)).text();
    for (const tool of calculatorsByCategory(category.slug)) check(html.includes(`href="${calculatorUrl(tool)}"`), `${categoryPath} does not link to ${tool.id}`);
  }

  for (const [href, source] of links) {
    const response = await fetch(baseUrl + href, { redirect: "manual" });
    await response.arrayBuffer();
    check(response.status < 400, `broken link ${href} (${response.status}) on ${source}`);
  }

  const sitemap = await (await fetch(`${baseUrl}/sitemap.xml`)).text();
  const sitemapPaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
  for (const pagePath of pages) check(sitemapPaths.includes(pagePath), `sitemap is missing ${pagePath}`);
  const listed = sitemapPaths.filter((item) => item.startsWith("/tools/calculators/"));
  check(listed.length === new Set(listed).size, "sitemap has duplicate calculator URLs");
  check(listed.length === toolPaths.length + categoryPaths.length, `sitemap lists ${listed.length} calculator paths, expected ${toolPaths.length + categoryPaths.length}`);

  const regression = {};
  const article = sitemapPaths.find((item) => item.startsWith("/blog/"));
  for (const route of ["/", "/blog", article, "/reviews", "/compare", "/best", "/topics", "/trending", "/products", "/login", "/privacy-policy", "/robots.txt", "/ads.txt", "/account", "/checkout", "/access"]) {
    const response = await fetch(baseUrl + route, { redirect: "manual" });
    await response.arrayBuffer();
    regression[route] = response.status;
    // ads.txt is 404 until a publisher id is configured
    check(response.status < 400 || route === "/ads.txt", `regression route ${route} returned ${response.status}`);
  }
  report.http = { pages: pages.length, categories: categoryPaths.length, uniqueInternalLinks: links.size, sitemapUrls: sitemapPaths.length, regression };
}

class Cdp {
  constructor(url) {
    this.url = url;
    this.nextId = 1;
    this.pending = new Map();
    this.exceptions = [];
    this.loads = 0;
  }
  connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.url);
      this.ws.addEventListener("open", () => resolve());
      this.ws.addEventListener("error", () => reject(new Error("CDP WebSocket error")));
      this.ws.addEventListener("message", (event) => {
        const message = JSON.parse(String(event.data));
        if (message.id && this.pending.has(message.id)) {
          const pending = this.pending.get(message.id);
          this.pending.delete(message.id);
          if (message.error) pending.reject(new Error(message.error.message));
          else pending.resolve(message.result ?? {});
          return;
        }
        if (message.method === "Page.loadEventFired") this.loads++;
        if (message.method === "Runtime.exceptionThrown") this.exceptions.push(message.params?.exceptionDetails?.exception?.description ?? "Runtime exception");
        if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") {
          this.exceptions.push(message.params.args.map((arg) => arg.value ?? arg.description).join(" ").slice(0, 300));
        }
      });
    });
  }
  send(method, params = {}) {
    const id = this.nextId++;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }));
  }
  async evaluate(expression) {
    const response = await this.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (response.exceptionDetails) throw new Error(response.exceptionDetails.exception?.description ?? "Evaluation failed");
    return response.result?.value;
  }
  async navigate(url, selector) {
    const before = this.loads;
    await this.send("Page.navigate", { url });
    for (let i = 0; i < 200; i++) {
      await sleep(50);
      if (this.loads > before && (await this.evaluate(`Boolean(document.querySelector(${JSON.stringify(selector)})) && !document.querySelector("div[hidden][id^='S:']")`).catch(() => false))) {
        // wait for React to attach before interacting
        for (let j = 0; j < 100; j++) {
          if (await this.evaluate(`(() => { const node = document.querySelector(${JSON.stringify(selector)}); return Boolean(node) && Object.keys(node).some((key) => key.startsWith('__react')); })()`)) return;
          await sleep(50);
        }
        throw new Error(`Page did not hydrate: ${url}`);
      }
    }
    throw new Error(`Timed out loading ${url}`);
  }
  viewport(width, height) {
    return this.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width < 700 });
  }
}

const pageHelpers = `
  window.__wait = () => new Promise((resolve) => setTimeout(resolve, 60));
  window.__set = async (element, value) => {
    const proto = element.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(element, value);
    element.dispatchEvent(new Event(element.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
    await window.__wait();
  };
  window.__button = (label) => [...document.querySelectorAll('button')].find((button) => button.textContent.trim() === label);
`;

const layoutProbe = `({
  overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
  h1Count: document.querySelectorAll('h1').length,
  unlabelled: [...document.querySelectorAll('form input, form select, main input, main select')].filter((field) => !field.labels?.length && !field.getAttribute('aria-label')).map((field) => field.id || field.name),
  unnamedButtons: [...document.querySelectorAll('button')].filter((button) => !(button.textContent.trim() || button.getAttribute('aria-label'))).length,
  duplicateIds: [...document.querySelectorAll('[id]')].map((node) => node.id).filter((id, index, all) => all.indexOf(id) !== index),
  unlabelledImages: [...document.querySelectorAll('svg[role="img"], img')].filter((node) => node.tagName === 'IMG' ? !node.hasAttribute('alt') : !node.getAttribute('aria-label') && !node.getAttribute('aria-labelledby') && !node.querySelector('title')).length,
})`;

function checkLayout(name, layout) {
  check(!layout.overflow, `${name} horizontal overflow`);
  check(layout.h1Count === 1, `${name} h1 count ${layout.h1Count}`);
  check(layout.unlabelled.length === 0, `${name} unlabelled fields ${layout.unlabelled.join(",")}`);
  check(layout.unnamedButtons === 0, `${name} unnamed buttons`);
  check(layout.duplicateIds.length === 0, `${name} duplicate ids ${[...new Set(layout.duplicateIds)].join(",")}`);
  check(layout.unlabelledImages === 0, `${name} unlabelled images`);
}

async function smoke(cdp, tool) {
  await cdp.viewport(360, 800);
  await cdp.navigate(baseUrl + calculatorUrl(tool), "form");
  await sleep(150);
  await cdp.evaluate(pageHelpers);
  const example = runCalculator(tool, { ...Object.fromEntries(tool.inputs.map((input) => [input.id, input.defaultValue])), ...tool.exampleValues });
  const result = await cdp.evaluate(`(async () => {
    const section = () => document.querySelector('#calculator-results-heading').closest('section');
    const panel = () => section().innerText;
    const cwv = { ...window.__cwv };
    const before = panel();
    const fields = [...document.querySelectorAll('form input, form select')].filter((field) => field.offsetParent !== null && !['currency', 'system'].includes(field.name));
    let changed = false;
    for (const field of fields) {
      if (!field.isConnected) continue;
      const original = field.value;
      let next;
      if (field.tagName === 'SELECT') next = [...field.options].map((option) => option.value).find((value) => value !== original);
      else if (field.type === 'number' || field.type === 'range') next = String(Number(original || 0) + 1);
      else if (field.type === 'date') { const date = new Date((original || '2026-06-15') + 'T00:00:00Z'); date.setUTCDate(date.getUTCDate() + 9); next = date.toISOString().slice(0, 10); }
      else if (field.type === 'time') next = original === '10:15' ? '11:45' : '10:15';
      else continue;
      await window.__set(field, next);
      changed = panel() !== before;
      if (changed) break;
    }
    window.__button('Reset').click();
    await window.__wait();
    const after = panel();
    let csv = '';
    const createUrl = URL.createObjectURL.bind(URL);
    URL.createObjectURL = (blob) => { blob.text().then((text) => { csv = text; }); return createUrl(blob); };
    window.__button('CSV')?.click();
    await window.__wait();
    const system = document.querySelector('form select#system');
    let systemSwitchOk = true;
    if (system) {
      const headline = () => Number(section().querySelector('dd')?.textContent.replace(/[^0-9.]/g, ''));
      const labels = () => document.querySelector('form').innerText;
      const [quantity, text] = [headline(), labels()];
      const next = system.value === 'metric' ? 'imperial' : 'metric';
      await window.__set(system, next);
      // the selector must stick, labels must change units and the same project must give the same quantity
      systemSwitchOk = system.value === next && labels() !== text && !panel().includes('Check the highlighted fields') && Math.abs(headline() - quantity) <= Math.max(1, quantity * 0.001);
      window.__button('Reset').click();
      await window.__wait();
    }
    const addRow = [...document.querySelectorAll('form button')].find((button) => button.textContent.trim().startsWith('Add '));
    let rowsOk = true;
    if (addRow) {
      const count = () => document.querySelectorAll('form fieldset').length;
      const rows = count();
      addRow.click();
      await window.__wait();
      rowsOk = count() === rows + 1;
    }
    return {
      changed,
      systemSwitchOk,
      rowsOk,
      hasError: after.includes('Check the highlighted fields'),
      broken: /NaN|Infinity|undefined/.test(document.querySelector('main')?.querySelector('form')?.parentElement?.parentElement?.innerText ?? after),
      csvButton: Boolean(window.__button('CSV')),
      csvBytes: csv.length,
      copy: Boolean(window.__button('Copy')),
      cwv,
    };
  })()`);
  check(result.changed, `${tool.id} did not react to input`);
  check(!result.hasError, `${tool.id} shows errors after reset`);
  check(!result.broken, `${tool.id} shows NaN/Infinity/undefined`);
  check(result.systemSwitchOk, `${tool.id} measurement system switch is wrong`);
  check(result.rowsOk, `${tool.id} could not add a row`);
  check(result.copy, `${tool.id} has no copy button`);
  if (example.table) check(result.csvButton && result.csvBytes > 0, `${tool.id} CSV export missing or empty`);
  checkLayout(`${tool.id} mobile`, await cdp.evaluate(layoutProbe));
  check(result.cwv.cls <= 0.1, `${tool.id} CLS ${result.cwv.cls}`);
  check(result.cwv.lcp <= 2500, `${tool.id} LCP ${result.cwv.lcp}`);
  return result.cwv;
}

async function browserChecks(report) {
  const port = 20000 + Math.floor(Math.random() * 20000);
  const userDir = fs.mkdtempSync(path.join(os.tmpdir(), "gplmart-chrome-"));
  const chrome = spawn(chromePath, ["--headless=new", "--no-first-run", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${port}`, `--user-data-dir=${userDir}`, "about:blank"], { stdio: "ignore" });
  children.push(chrome);
  let socketUrl;
  for (let i = 0; i < 80 && !socketUrl; i++) {
    try {
      socketUrl = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((item) => item.type === "page")?.webSocketDebuggerUrl;
    } catch {}
    await sleep(150);
  }
  const cdp = new Cdp(socketUrl);
  await cdp.connect();
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Page.addScriptToEvaluateOnNewDocument", {
    source: `window.__cwv = { lcp: 0, cls: 0 };
      new PerformanceObserver((list) => { for (const entry of list.getEntries()) window.__cwv.lcp = Math.round(entry.startTime); }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((list) => { for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__cwv.cls += entry.value; }).observe({ type: 'layout-shift', buffered: true });`,
  });

  const metrics = [];
  for (const tool of calculators) {
    try {
      metrics.push({ id: tool.id, ...(await smoke(cdp, tool)) });
    } catch (error) {
      failures.push(`${tool.id} ${error.message}`);
    }
  }
  const lcps = metrics.map((item) => item.lcp).sort((a, b) => a - b);
  report.browser = {
    calculatorsTested: metrics.length,
    medianLcpMs: lcps[Math.floor(lcps.length / 2)],
    maxLcpMs: lcps.at(-1),
    maxCls: Math.max(...metrics.map((item) => item.cls)),
  };

  const categories = activeCalculatorCategories();
  const layoutPaths = ["/tools", "/tools/calculators", ...categories.map((category) => `/tools/calculators/${category.slug}`), ...categories.map((category) => calculatorUrl(calculatorsByCategory(category.slug).at(-1)))];
  for (const [width, height] of [[360, 800], [768, 1024], [1440, 900]]) {
    await cdp.viewport(width, height);
    for (const pagePath of layoutPaths) {
      await cdp.navigate(baseUrl + pagePath, "h1");
      checkLayout(`${pagePath} @${width}`, await cdp.evaluate(layoutProbe));
    }
  }
  report.browser.responsivePagesPerViewport = layoutPaths.length;

  await cdp.viewport(1440, 900);
  await cdp.navigate(`${baseUrl}/tools/calculators`, "#tools-search");
  await sleep(300);
  await cdp.evaluate(pageHelpers);
  const target = calculators.at(-1);
  const category = categories[0];
  const directory = await cdp.evaluate(`(async () => {
    const section = () => document.querySelector('#all-calculators').closest('section');
    const links = () => [...section().querySelectorAll('a')].map((a) => a.getAttribute('href'));
    await window.__set(document.querySelector('#tools-search'), ${JSON.stringify(target.title)});
    const search = links();
    await window.__set(document.querySelector('#tools-search'), '');
    const all = links().length;
    [...section().querySelectorAll('button[aria-pressed]')].find((button) => button.textContent.startsWith(${JSON.stringify(`${category.shortName} `)}))?.click();
    await window.__wait();
    return { search, all, filtered: links().length, url: location.href };
  })()`);
  check(directory.search.includes(calculatorUrl(target)), "directory search did not find the newest calculator");
  check(directory.all === calculators.length, `directory lists ${directory.all} of ${calculators.length}`);
  check(directory.filtered === calculatorsByCategory(category.slug).length, `category filter shows ${directory.filtered}`);
  check(!directory.url.includes("?"), "directory filters changed the URL");

  await cdp.navigate(baseUrl + calculatorUrl(calculators[0]), "form");
  let reached = false;
  for (let i = 0; i < 60 && !reached; i++) {
    const key = { key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 };
    await cdp.send("Input.dispatchKeyEvent", { type: "keyDown", ...key });
    await cdp.send("Input.dispatchKeyEvent", { type: "keyUp", ...key });
    reached = await cdp.evaluate(`Boolean(document.activeElement?.closest('form'))`);
  }
  check(reached, "keyboard did not reach the calculator form");

  report.exceptions = cdp.exceptions;
  check(cdp.exceptions.length === 0, `browser errors: ${cdp.exceptions.slice(0, 5).join(" | ")}`);
  cdp.ws.close();
  chrome.kill();
  await sleep(500);
  try {
    fs.rmSync(userDir, { recursive: true, force: true });
  } catch {}
}

const report = { calculators: calculators.length, activeCategories: activeCalculatorCategories().map((category) => `${category.slug}:${calculatorsByCategory(category.slug).length}`) };
try {
  if (!baseUrl) await startServer();
  report.baseUrl = baseUrl;
  await httpChecks(report);
  await browserChecks(report);
} finally {
  for (const child of children) child.kill();
}
report.failures = failures;
const output = process.env.TOOLS_REPORT || path.join(os.tmpdir(), "gplmart-tools-verification.json");
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
console.log(failures.length ? `FAILED with ${failures.length} problem(s)` : `Verification passed for ${calculators.length} calculators`);
process.exitCode = failures.length ? 1 : 0;
