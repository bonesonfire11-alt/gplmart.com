import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);
const chromePath = chromeCandidates.find((candidate) => fs.existsSync(candidate));
if (!chromePath) throw new Error("Chrome was not found. Set CHROME_PATH to a Chrome or Chromium executable.");
const port = 10000 + Math.floor(Math.random() * 20000);
const baseUrl = (process.env.TOOLS_BASE_URL ?? "http://localhost:3100").replace(/\/$/, "");
const userDir = fs.mkdtempSync(path.join(os.tmpdir(), "gplmart-chrome-"));
const chrome = spawn(chromePath, [
  "--headless=new",
  "--no-first-run",
  "--disable-gpu",
  "--hide-scrollbars",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${userDir}`,
  "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForDebugger() {
  for (let i = 0; i < 80; i++) {
    try {
      const pages = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = pages.find((item) => item.type === "page");
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(150);
  }
  throw new Error("Chrome DevTools endpoint did not start");
}

class Cdp {
  constructor(url) {
    this.url = url;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
    this.exceptions = [];
  }

  connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.url);
      this.ws.addEventListener("open", () => resolve());
      this.ws.addEventListener("error", (event) => reject(new Error(`CDP WebSocket error: ${event.message ?? "unknown"}`)));
      this.ws.addEventListener("message", (event) => {
        const message = JSON.parse(String(event.data));
        if (message.id && this.pending.has(message.id)) {
          const pending = this.pending.get(message.id);
          this.pending.delete(message.id);
          if (message.error) pending.reject(new Error(message.error.message));
          else pending.resolve(message.result ?? {});
          return;
        }
        if (message.method === "Runtime.exceptionThrown") {
          this.exceptions.push(message.params?.exceptionDetails?.text ?? "Runtime exception");
        }
        for (const listener of this.listeners.get(message.method) ?? []) listener(message.params);
      });
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }));
  }

  on(method, listener) {
    const existing = this.listeners.get(method) ?? [];
    existing.push(listener);
    this.listeners.set(method, existing);
  }

  close() {
    this.ws?.close();
  }
}

async function evaluate(cdp, expression) {
  const response = await cdp.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (response.exceptionDetails) throw new Error(response.exceptionDetails.text ?? "Evaluation failed");
  return response.result?.value;
}

async function waitForReady(cdp, selector = "body") {
  for (let i = 0; i < 100; i++) {
    const ready = await evaluate(cdp, `document.readyState === "complete" && Boolean(document.querySelector(${JSON.stringify(selector)}))`).catch(() => false);
    if (ready) return;
    await sleep(100);
  }
  throw new Error(`Timed out waiting for ${selector}`);
}

async function navigate(cdp, url, selector = "body") {
  let loadFired = false;
  cdp.on("Page.loadEventFired", () => {
    loadFired = true;
  });
  await cdp.send("Page.navigate", { url });
  for (let i = 0; i < 100 && !loadFired; i++) await sleep(100);
  if (!loadFired) throw new Error(`Timed out waiting for load event: ${url}`);
  await waitForReady(cdp, selector);
  await sleep(900);
}

async function pressTab(cdp) {
  const key = { key: "Tab", code: "Tab", windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9 };
  await cdp.send("Input.dispatchKeyEvent", { type: "keyDown", ...key });
  await cdp.send("Input.dispatchKeyEvent", { type: "keyUp", ...key });
  await sleep(45);
}

async function capture(cdp, file) {
  const shot = await cdp.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  fs.writeFileSync(file, Buffer.from(shot.data, "base64"));
}

const cwvObserver = `
window.__cwv = { lcp: 0, cls: 0, maxEventDuration: 0 };
try {
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) window.__cwv.lcp = Math.max(window.__cwv.lcp, entry.startTime);
  }).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__cwv.cls += entry.value;
  }).observe({ type: "layout-shift", buffered: true });
  try {
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) window.__cwv.maxEventDuration = Math.max(window.__cwv.maxEventDuration, entry.duration || 0);
    }).observe({ type: "event", buffered: true, durationThreshold: 16 });
    window.__cwv.eventObserver = true;
  } catch {
    window.__cwv.eventObserver = false;
  }
} catch {}
`;

async function measureLayout(cdp, width, height, mobile, shotFile) {
  await cdp.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: mobile ? 2 : 1, mobile });
  await navigate(cdp, `${baseUrl}/tools/calculators/business/profit-margin`, "#revenue");
  const metrics = await evaluate(cdp, `(() => {
    const live = document.querySelector('[aria-live="polite"]');
    const fields = [...document.querySelectorAll('form input, form select')].map((el) => ({
      id: el.id,
      type: el.type,
      labelled: Boolean(document.querySelector('label[for="' + CSS.escape(el.id) + '"]')),
      invalidState: el.getAttribute('aria-invalid')
    }));
    return {
      viewport: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      h1Count: document.querySelectorAll('h1').length,
      resultText: live?.innerText ?? '',
      fields,
      unnamedButtons: [...document.querySelectorAll('button')].filter((button) => !button.textContent.trim() && !button.getAttribute('aria-label')).length,
      adScripts: document.querySelectorAll('script[src*="adsbygoogle"]').length,
      jsResources: performance.getEntriesByType('resource').filter((entry) => entry.name.endsWith('.js')).length,
      jsTransferBytes: performance.getEntriesByType('resource').filter((entry) => entry.name.endsWith('.js')).reduce((sum, entry) => sum + (entry.transferSize || 0), 0),
      cwv: window.__cwv
    };
  })()`);
  await capture(cdp, shotFile);
  return metrics;
}

async function main() {
  const wsUrl = await waitForDebugger();
  const cdp = new Cdp(wsUrl);
  await cdp.connect();
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Page.addScriptToEvaluateOnNewDocument", { source: cwvObserver });

  const report = { layouts: {}, responsivePages: {}, interactions: {}, accessibility: {}, seo: {}, performance: {}, exceptions: [] };
  for (const layout of [
    { name: "mobile", width: 390, height: 844, mobile: true, shot: path.join(os.tmpdir(), "gplmart-tools-mobile.png") },
    { name: "tablet", width: 768, height: 1024, mobile: true, shot: path.join(os.tmpdir(), "gplmart-tools-tablet.png") },
    { name: "small-desktop", width: 1024, height: 900, mobile: false, shot: path.join(os.tmpdir(), "gplmart-tools-small-desktop.png") },
    { name: "desktop", width: 1440, height: 1000, mobile: false, shot: path.join(os.tmpdir(), "gplmart-tools-desktop.png") },
  ]) {
    report.layouts[layout.name] = await measureLayout(cdp, layout.width, layout.height, layout.mobile, layout.shot);
    report.layouts[layout.name].screenshot = layout.shot;
  }

  await cdp.send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  for (const responsivePath of [
    "/tools/calculators/ecommerce/shopify-fee",
    "/tools/calculators/marketing/google-ads-roi",
    "/tools/calculators",
  ]) {
    await navigate(cdp, baseUrl + responsivePath, responsivePath.includes("calculators/") ? "form" : "#tools-search");
    const key = responsivePath.split("/").pop() || "calculators";
    report.responsivePages[key] = await evaluate(cdp, `(() => ({
      horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      tableCount: document.querySelectorAll('table').length,
      tableContainers: [...document.querySelectorAll('table')].map((table) => {
        const container = table.closest('.overflow-x-auto');
        return container ? { scrollWidth: container.scrollWidth, clientWidth: container.clientWidth } : null;
      }),
      tableInsideScrollContainer: [...document.querySelectorAll('table')].every((table) => Boolean(table.closest('.overflow-x-auto'))),
    }))()`);
    if (key === "shopify-fee") await capture(cdp, path.join(os.tmpdir(), "gplmart-shopify-fee-mobile.png"));
  }

  await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await navigate(cdp, `${baseUrl}/tools/calculators/business/profit-margin`, "#revenue");
  report.performance.profitMarginInitial = await evaluate(cdp, `window.__cwv`);

  const initial = await evaluate(cdp, `document.querySelector('[aria-live="polite"]')?.innerText ?? ''`);
  await evaluate(cdp, `(() => {
    const input = document.querySelector('#revenue');
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    setter.call(input, '1500');
    input.dispatchEvent(new Event('input', { bubbles: true }));
  })()`);
  await sleep(180);
  const updated = await evaluate(cdp, `document.querySelector('[aria-live="polite"]')?.innerText ?? ''`);
  const interactionLatencyMs = await evaluate(cdp, `new Promise((resolve) => {
    const input = document.querySelector('#revenue');
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    const start = performance.now();
    setter.call(input, '1400');
    input.dispatchEvent(new Event('input', { bubbles: true }));
    requestAnimationFrame(() => requestAnimationFrame(() => resolve(performance.now() - start)));
  })`);
  await evaluate(cdp, `(() => {
    const input = document.querySelector('#revenue');
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    setter.call(input, '0');
    input.dispatchEvent(new Event('input', { bubbles: true }));
  })()`);
  await sleep(180);
  const invalid = await evaluate(cdp, `({
    error: document.querySelector('#revenue-error')?.textContent ?? '',
    panel: document.querySelector('[aria-live="polite"]')?.innerText ?? ''
  })`);
  await evaluate(cdp, `[...document.querySelectorAll('button')].find((button) => button.textContent.includes('Reset'))?.click()`);
  await sleep(180);
  const resetValue = await evaluate(cdp, `document.querySelector('#revenue')?.value ?? ''`);

  await evaluate(cdp, `(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async (text) => { window.__copiedResults = text; } },
    });
    const originalCreateObjectURL = URL.createObjectURL.bind(URL);
    URL.createObjectURL = (blob) => {
      blob.text().then((text) => { window.__csvText = text; });
      return originalCreateObjectURL(blob);
    };
  })()`);
  await evaluate(cdp, `[...document.querySelectorAll('button')].find((button) => button.textContent.trim() === 'Copy')?.click()`);
  await sleep(220);
  await evaluate(cdp, `[...document.querySelectorAll('button')].find((button) => button.textContent.trim() === 'CSV')?.click()`);
  await sleep(320);
  const outputControls = await evaluate(cdp, `({
    copied: window.__copiedResults ?? '',
    csv: window.__csvText ?? '',
    copyButtonConfirmed: [...document.querySelectorAll('button')].some((button) => button.textContent.includes('Copied')),
  })`);

  report.interactions.profitMargin = {
    initialHasExpectedResult: initial.includes("$450.00") && initial.includes("37.5%"),
    updatedHasExpectedResult: updated.includes("$750.00") && updated.includes("50%"),
    invalidShowsInlineError: invalid.error.includes("greater than zero"),
    invalidShowsStatus: invalid.panel.includes("Check the highlighted fields"),
    resetRestoresDefault: resetValue === "1200",
    copyProducesResults: outputControls.copied.includes("Gross profit: $450.00") && outputControls.copied.includes("Profit margin: 37.5%"),
    copyButtonConfirmed: outputControls.copyButtonConfirmed,
    csvExportProducesTable: outputControls.csv.includes("Measure") && outputControls.csv.includes("Gross profit") && outputControls.csv.includes("$450.00"),
    interactionLatencyMs,
    interactionLatencyUnder200ms: interactionLatencyMs < 200,
  };

  await sleep(250);
  report.performance.profitMarginAfterSyntheticInput = await evaluate(cdp, `window.__cwv`);
  report.seo.profitMargin = await evaluate(cdp, `(() => ({
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content ?? '',
    canonical: document.querySelector('link[rel="canonical"]')?.href ?? '',
    ogTitle: document.querySelector('meta[property="og:title"]')?.content ?? '',
    ogUrl: document.querySelector('meta[property="og:url"]')?.content ?? '',
    robotsMeta: document.querySelector('meta[name="robots"]')?.content ?? null,
    h1Count: document.querySelectorAll('h1').length,
    jsonLdTypes: [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap((script) => {
      try {
        const parsed = JSON.parse(script.textContent);
        return parsed['@graph'] ? parsed['@graph'].map((item) => item['@type']) : [parsed['@type']];
      } catch { return ['invalid']; }
    })
  }))()`);

  await evaluate(cdp, `document.body.focus()`);
  const focusTrail = [];
  for (let i = 0; i < 42; i++) {
    await pressTab(cdp);
    const active = await evaluate(cdp, `({
      tag: document.activeElement?.tagName ?? '',
      id: document.activeElement?.id ?? '',
      text: (document.activeElement?.innerText || document.activeElement?.getAttribute('aria-label') || '').trim().slice(0, 60)
    })`);
    focusTrail.push(active);
    if (active.id === "revenue") break;
  }
  report.accessibility.keyboardReachesCalculatorInput = focusTrail.some((item) => item.id === "revenue");
  report.accessibility.focusTrailTail = focusTrail.slice(-8);

  report.interactions.calculatorSmoke = {};
  const calculatorPaths = [
    "/tools/calculators/business/profit-margin",
    "/tools/calculators/ecommerce/markup",
    "/tools/calculators/marketing/roas",
    "/tools/calculators/finance/break-even",
    "/tools/calculators/mathematics/percentage",
    "/tools/calculators/ecommerce/shopify-profit",
    "/tools/calculators/ecommerce/shopify-fee",
    "/tools/calculators/ecommerce/dropshipping-profit",
    "/tools/calculators/ecommerce/product-pricing",
    "/tools/calculators/ecommerce/payment-processing-fee",
    "/tools/calculators/ecommerce/marketplace-fee",
    "/tools/calculators/ecommerce/discount",
    "/tools/calculators/marketing/break-even-roas",
    "/tools/calculators/marketing/google-ads-roi",
    "/tools/calculators/marketing/facebook-ads-cost",
    "/tools/calculators/marketing/conversion-rate",
    "/tools/calculators/marketing/ctr",
    "/tools/calculators/marketing/cpc",
    "/tools/calculators/marketing/cpm",
    "/tools/calculators/marketing/cpa",
    "/tools/calculators/marketing/customer-acquisition-cost",
    "/tools/calculators/marketing/customer-lifetime-value",
    "/tools/calculators/marketing/adsense-revenue",
    "/tools/calculators/marketing/email-marketing-roi",
    "/tools/calculators/business/affiliate-commission",
    "/tools/calculators/business/freelance-hourly-rate",
    "/tools/calculators/business/hourly-to-annual-salary",
    "/tools/calculators/finance/sales-tax",
    "/tools/calculators/finance/gst",
    "/tools/calculators/finance/vat",
  ];
  const advancedCsvPaths = new Set([
    "/tools/calculators/ecommerce/shopify-profit",
    "/tools/calculators/ecommerce/shopify-fee",
    "/tools/calculators/ecommerce/dropshipping-profit",
    "/tools/calculators/ecommerce/product-pricing",
    "/tools/calculators/ecommerce/payment-processing-fee",
    "/tools/calculators/marketing/google-ads-roi",
    "/tools/calculators/marketing/facebook-ads-cost",
  ]);
  for (const calculatorPath of calculatorPaths) {
    const key = calculatorPath.split("/").pop();
    await navigate(cdp, baseUrl + calculatorPath, "form");
    const smoke = await evaluate(cdp, `(async () => {
      const panel = () => document.querySelector('[aria-live="polite"]')?.innerText ?? '';
      const before = panel();
      const input = [...document.querySelectorAll('form input[type="number"]')].find((candidate) => candidate.offsetParent !== null);
      let changed = false;
      if (input) {
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
        setter.call(input, String(Number(input.value) + 1));
        input.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        changed = panel() !== before;
      }
      return {
        rendered: before.length > 0,
        noInlineError: !before.includes('Check the highlighted fields'),
        noBrokenNumber: !/NaN|Infinity|undefined/.test(document.querySelector('#calculator-results-heading')?.closest('section')?.innerText ?? before),
        interactiveChange: changed,
        h1Count: document.querySelectorAll('h1').length,
        canonicalHref: document.querySelector('link[rel="canonical"]')?.href ?? '',
        csvAvailable: [...document.querySelectorAll('button')].some((button) => button.textContent.trim() === 'CSV'),
        tableCount: document.querySelectorAll('table').length,
        chartCount: document.querySelectorAll('[role="img"]').length,
      };
    })()`);
    try {
      smoke.canonicalCorrect = new URL(smoke.canonicalHref).pathname === calculatorPath;
    } catch {
      smoke.canonicalCorrect = false;
    }
    smoke.csvExpected = advancedCsvPaths.has(calculatorPath);
    report.interactions.calculatorSmoke[key] = smoke;
  }

  await navigate(cdp, `${baseUrl}/tools/calculators/mathematics/percentage`, "#mode");
  await evaluate(cdp, `(() => {
    const select = document.querySelector('#mode');
    const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set;
    setter.call(select, 'percent-change');
    select.dispatchEvent(new Event('change', { bubbles: true }));
  })()`);
  await sleep(180);
  report.interactions.percentageMode = await evaluate(cdp, `({
    visibleInitial: Boolean(document.querySelector('#initial')),
    resultText: document.querySelector('[aria-live="polite"]')?.innerText ?? ''
  })`);
  report.interactions.percentageMode.modeSwitchWorks = report.interactions.percentageMode.visibleInitial && report.interactions.percentageMode.resultText.includes("25%");

  await navigate(cdp, `${baseUrl}/tools/calculators`, "#tools-search");
  await evaluate(cdp, `(() => {
    const input = document.querySelector('#tools-search');
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    setter.call(input, 'shopify fee');
    input.dispatchEvent(new Event('input', { bubbles: true }));
  })()`);
  await sleep(180);
  const searchResult = await evaluate(cdp, `(() => {
    const section = document.querySelector('#all-calculators')?.closest('section') ?? document;
    return {
      text: section.textContent.includes('Shopify Fee Calculator'),
      cards: [...section.querySelectorAll('a')].filter((a) => a.textContent.includes('Open tool')).length,
      profitVisible: [...section.querySelectorAll('a')].some((a) => a.textContent.includes('Profit Margin Calculator')),
      url: location.href
    };
  })()`);
  await evaluate(cdp, `(() => {
    const input = document.querySelector('#tools-search');
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    setter.call(input, '');
    input.dispatchEvent(new Event('input', { bubbles: true }));
    [...document.querySelectorAll('button')].find((button) => button.textContent.includes('Marketing'))?.click();
  })()`);
  await sleep(180);
  const filterResult = await evaluate(cdp, `(() => {
    const section = document.querySelector('#all-calculators')?.closest('section') ?? document;
    return {
      cards: [...section.querySelectorAll('a')].filter((a) => a.textContent.includes('Open tool')).length,
      roasVisible: [...section.querySelectorAll('a')].some((a) => a.textContent.includes('ROAS Calculator')),
      vatVisible: [...section.querySelectorAll('a')].some((a) => a.textContent.includes('VAT Calculator')),
      url: location.href
    };
  })()`);
  report.interactions.directorySearch = {
    ...searchResult,
    marketingFilterCards: filterResult.cards,
    marketingFilterCorrect: filterResult.roasVisible && !filterResult.vatVisible && filterResult.cards === 13,
    filterUrl: filterResult.url,
  };

  report.exceptions = cdp.exceptions;
  cdp.close();

  const failures = [];
  for (const [name, layout] of Object.entries(report.layouts)) {
    if (layout.horizontalOverflow) failures.push(name + " horizontal overflow");
    if (layout.h1Count !== 1) failures.push(name + " h1 count " + layout.h1Count);
    if (layout.fields.some((field) => !field.labelled)) failures.push(name + " unlabelled field");
    if (layout.unnamedButtons !== 0) failures.push(name + " unnamed buttons");
    if ((layout.cwv?.cls ?? 0) > 0.1) failures.push(name + " initial CLS " + layout.cwv.cls);
    if ((layout.cwv?.lcp ?? 0) > 2500) failures.push(name + " initial LCP " + layout.cwv.lcp);
  }
  for (const [name, passed] of Object.entries(report.interactions.profitMargin)) if (typeof passed !== "number" && !passed) failures.push("profit margin " + name);
  for (const [name, smoke] of Object.entries(report.interactions.calculatorSmoke ?? {})) {
    if (!smoke.rendered || !smoke.noInlineError || !smoke.noBrokenNumber || !smoke.interactiveChange || smoke.h1Count !== 1 || !smoke.canonicalCorrect) failures.push(name + " browser smoke failed");
    if (smoke.csvExpected && !smoke.csvAvailable) failures.push(name + " CSV export missing");
  }
  for (const [name, page] of Object.entries(report.responsivePages ?? {})) {
    if (page.horizontalOverflow) failures.push(name + " mobile horizontal overflow");
    if (page.tableCount > 0 && !page.tableInsideScrollContainer) failures.push(name + " table outside scroll container");
  }
  if (!report.interactions.percentageMode.modeSwitchWorks) failures.push("percentage mode switch failed");
  if (!report.interactions.directorySearch.text || report.interactions.directorySearch.cards !== 1 || report.interactions.directorySearch.profitVisible || report.interactions.directorySearch.url.includes("?")) failures.push("directory search failed");
  if (!report.interactions.directorySearch.marketingFilterCorrect || report.interactions.directorySearch.filterUrl.includes("?")) failures.push("directory category filter failed");
  if (!report.accessibility.keyboardReachesCalculatorInput) failures.push("keyboard did not reach calculator input");
  if (!report.seo.profitMargin?.canonical.endsWith("/tools/calculators/business/profit-margin")) failures.push("missing self canonical");
  if (!report.seo.profitMargin?.jsonLdTypes?.includes("WebApplication") || !report.seo.profitMargin?.jsonLdTypes?.includes("BreadcrumbList")) failures.push("missing structured data");
  if (report.seo.profitMargin?.robotsMeta && !report.seo.profitMargin.robotsMeta.includes("index")) failures.push("unexpected robots meta");
  if (report.exceptions.length) failures.push("browser exceptions: " + report.exceptions.join("; "));

  console.log(JSON.stringify(report, null, 2));
  if (failures.length) {
    console.error("FAILURES:\n" + failures.join("\n"));
    process.exitCode = 1;
  } else {
    console.log("CDP verification passed");
  }
}

try {
  await main();
} finally {
  chrome.kill();
  try { fs.rmSync(userDir, { recursive: true, force: true }); } catch {}
}
