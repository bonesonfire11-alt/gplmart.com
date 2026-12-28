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

const baseUrl = (process.env.SITE_AUDIT_BASE_URL ?? process.env.TOOLS_BASE_URL ?? "http://localhost:3100").replace(/\/$/, "");
const full = process.env.SITE_AUDIT_FULL === "1";
const quick = process.env.SITE_AUDIT_QUICK === "1";
const outputFile = process.env.SITE_AUDIT_OUTPUT ?? path.join(os.tmpdir(), "gplmart-site-quality-audit.json");
const screenshotDir = path.join(os.tmpdir(), "gplmart-site-audit-shots");
fs.mkdirSync(screenshotDir, { recursive: true });

const port = 10000 + Math.floor(Math.random() * 20000);
const userDir = fs.mkdtempSync(path.join(os.tmpdir(), "gplmart-quality-chrome-"));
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
    this.consoleErrors = [];
    this.networkFailures = [];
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
          this.exceptions.push(message.params?.exceptionDetails?.exception?.description ?? message.params?.exceptionDetails?.text ?? "Runtime exception");
        }
        if (message.method === "Runtime.consoleAPICalled" && message.params?.type === "error") {
          const text = (message.params.args ?? []).map((arg) => arg.value ?? arg.description ?? "").join(" ");
          if (!text.includes("favicon")) this.consoleErrors.push(text.slice(0, 500));
        }
        if (message.method === "Network.responseReceived") {
          const response = message.params?.response;
          if (response?.status >= 400 && !response.url.includes("favicon") && !response.url.includes("/_vercel/insights/")) {
            this.networkFailures.push({ status: response.status, url: response.url.slice(0, 300), type: message.params.type });
          }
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

  resetObservers() {
    this.exceptions = [];
    this.consoleErrors = [];
    this.networkFailures = [];
  }

  close() {
    this.ws?.close();
  }
}

async function evaluate(cdp, expression) {
  const response = await cdp.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (response.exceptionDetails) throw new Error(response.exceptionDetails.exception?.description ?? response.exceptionDetails.text ?? "Evaluation failed");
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

async function navigate(cdp, url, selector = "body", settleMs = quick ? 400 : 800) {
  let loadFired = false;
  const listener = () => {
    loadFired = true;
  };
  cdp.on("Page.loadEventFired", listener);
  await cdp.send("Page.navigate", { url });
  for (let i = 0; i < 100 && !loadFired; i++) await sleep(100);
  if (!loadFired) throw new Error(`Timed out waiting for load event: ${url}`);
  await waitForReady(cdp, selector);
  await sleep(settleMs);
}

async function capture(cdp, name) {
  const shot = await cdp.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  const file = path.join(screenshotDir, `${name}.png`);
  fs.writeFileSync(file, Buffer.from(shot.data, "base64"));
  return file;
}

function descriptorScript() {
  return String.raw`
  (() => {
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;
    const visible = (el) => {
      if (!(el instanceof Element)) return false;
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) !== 0 && rect.width > 0 && rect.height > 0;
    };
    const nameOf = (el) => {
      const id = el.id ? '#' + el.id : '';
      const cls = typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).filter(Boolean).slice(0, 3).join('.') : '';
      const text = (el.innerText || el.getAttribute('aria-label') || el.getAttribute('alt') || '').replace(/\s+/g, ' ').trim().slice(0, 70);
      return el.tagName.toLowerCase() + id + cls + (text ? ' "' + text + '"' : '');
    };
    const isClippedByAncestor = (el) => {
      const rect = el.getBoundingClientRect();
      let node = el.parentElement;
      while (node && node !== document.body) {
        const style = getComputedStyle(node);
        if (/(auto|scroll|hidden|clip)/.test(style.overflowX)) {
          const parent = node.getBoundingClientRect();
          if (rect.left >= parent.left - 1 && rect.right <= parent.right + 1) return true;
        }
        node = node.parentElement;
      }
      return false;
    };
    const overflowOffenders = [...document.querySelectorAll('body *')]
      .filter((el) => visible(el) && !isClippedByAncestor(el))
      .map((el) => ({ el, rect: el.getBoundingClientRect() }))
      .filter(({ rect }) => rect.left < -1 || rect.right > vw + 1)
      .slice(0, 12)
      .map(({ el, rect }) => ({ element: nameOf(el), left: Math.round(rect.left), right: Math.round(rect.right), width: Math.round(rect.width) }));

    const exposed = (el) => !el.closest('[aria-hidden="true"],[inert]') && !el.matches('.sr-only');
    const controls = [...document.querySelectorAll('input,select,textarea')].filter((el) => visible(el) && exposed(el) && el.type !== 'hidden');
    const unlabelledControls = controls.filter((el) => {
      const aria = el.getAttribute('aria-label') || el.getAttribute('aria-labelledby');
      return !(aria && aria.trim()) && !(el.labels && el.labels.length > 0);
    }).map((el) => nameOf(el)).slice(0, 20);

    const interactive = [...document.querySelectorAll('a[href],button,input,select,textarea,summary')].filter((el) => visible(el) && exposed(el) && !el.disabled);
    const smallTargets = interactive.map((el) => {
      const rect = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return { el, rect, inline: style.display === 'inline' };
    }).filter(({ rect }) => rect.width < 40 || rect.height < 40)
      .map(({ el, rect, inline }) => ({ element: nameOf(el), width: Math.round(rect.width), height: Math.round(rect.height), inline })).slice(0, 40);
    const smallNonInlineTargets = smallTargets.filter((target) => !target.inline).length;

    const tables = [...document.querySelectorAll('table')].filter(visible).map((table) => ({
      insideScroller: Boolean(table.closest('.overflow-x-auto,[data-scroll-x]')),
      scrollWidth: table.scrollWidth,
      clientWidth: table.clientWidth,
      caption: table.caption?.innerText?.trim().slice(0, 80) ?? '',
    }));
    const problematicTables = tables.filter((table) => !table.insideScroller && table.scrollWidth > table.clientWidth + 1);

    const preBlocks = [...document.querySelectorAll('pre')].filter(visible).map((pre) => ({
      scrollWidth: pre.scrollWidth,
      clientWidth: pre.clientWidth,
      overflowX: getComputedStyle(pre).overflowX,
      text: pre.innerText.slice(0, 60),
    }));
    const clippedPreBlocks = preBlocks.filter((pre) => pre.scrollWidth > pre.clientWidth + 1 && pre.overflowX === 'visible');

    const accessibleName = (el) => el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.innerText || el.textContent || el.querySelector('img[alt]')?.getAttribute('alt');
    const buttonsWithoutNames = [...document.querySelectorAll('button')].filter((el) => visible(el) && exposed(el)).filter((button) => {
      const label = accessibleName(button);
      return !label || !label.trim();
    }).map((el) => nameOf(el)).slice(0, 20);
    const linksWithoutNames = [...document.querySelectorAll('a[href]')].filter((el) => visible(el) && exposed(el)).filter((link) => {
      const label = accessibleName(link);
      return !label || !label.trim();
    }).map((el) => nameOf(el)).slice(0, 20);

    const imagesMissingAlt = [...document.querySelectorAll('img')].filter((el) => visible(el) && exposed(el)).filter((img) => !img.hasAttribute('alt')).map((img) => nameOf(img)).slice(0, 20);
    const controlsUnder16px = controls.map((el) => ({ el, fontSize: Number.parseFloat(getComputedStyle(el).fontSize) || 0 }))
      .filter(({ fontSize }) => fontSize > 0 && fontSize < 16)
      .map(({ el, fontSize }) => ({ element: nameOf(el), fontSize })).slice(0, 30);

    const fixedOrSticky = [...document.querySelectorAll('body *')].filter((el) => {
      if (!visible(el)) return false;
      const position = getComputedStyle(el).position;
      return position === 'fixed' || position === 'sticky';
    }).length;

    return {
      url: location.href,
      path: location.pathname,
      viewport: { width: vw, height: vh },
      document: {
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
        scrollHeight: document.documentElement.scrollHeight,
      },
      overflowOffenders,
      h1: { count: [...document.querySelectorAll('h1')].filter(visible).length, texts: [...document.querySelectorAll('h1')].filter(visible).map((h) => h.innerText.trim()).slice(0, 5) },
      title: document.title,
      meta: {
        viewport: document.querySelector('meta[name="viewport"]')?.content ?? '',
        description: document.querySelector('meta[name="description"]')?.content ?? '',
        robots: document.querySelector('meta[name="robots"]')?.content ?? '',
        canonical: document.querySelector('link[rel="canonical"]')?.href ?? '',
      },
      accessibility: {
        unlabelledControls,
        buttonsWithoutNames,
        linksWithoutNames,
        imagesMissingAltCount: imagesMissingAlt.length,
        imagesMissingAlt,
        smallNonInlineTargets,
        smallTargets,
      },
      forms: { visibleControls: controls.length, controlsUnder16pxCount: controlsUnder16px.length, controlsUnder16px },
      tables: { count: tables.length, problematicTables, details: tables.slice(0, 10) },
      code: { preCount: preBlocks.length, clippedPreBlocks },
      layout: { fixedOrStickyCount: fixedOrSticky },
      landmarks: {
        main: document.querySelectorAll('main').length,
        nav: document.querySelectorAll('nav').length,
        footer: document.querySelectorAll('footer').length,
      },
    };
  })()`;
}

const representativeRoutes = [
  { path: "/", key: "home", shot: true },
  { path: "/blog", key: "blog" },
  { path: "/blog/best-vpn-services-tested-and-ranked", key: "article", shot: true },
  { path: "/reviews", key: "reviews" },
  { path: "/compare", key: "compare" },
  { path: "/best", key: "best" },
  { path: "/trending", key: "trending" },
  { path: "/topics", key: "topics" },
  { path: "/topics/vpn-privacy", key: "topic" },
  { path: "/authors", key: "authors" },
  { path: "/products", key: "products", shot: true },
  { path: "/products/shopify-liquid-code-bundle", key: "product", shot: true },
  { path: "/cart", key: "cart", shot: true },
  { path: "/checkout", key: "checkout", shot: true },
  { path: "/login", key: "login" },
  { path: "/signup", key: "signup" },
  { path: "/forgot-password", key: "forgot-password" },
  { path: "/access", key: "access" },
  { path: "/payment/failed", key: "payment-failed" },
  { path: "/tools", key: "tools", shot: true },
  { path: "/tools/calculators", key: "calculators", shot: true },
  { path: "/tools/calculators/business/profit-margin", key: "calculator", shot: true },
  { path: "/tools/calculators/ecommerce/shopify-fee", key: "calculator-table" },
  { path: "/tools/subscription-calculator", key: "legacy-calculator" },
  { path: "/tools/liquid-check", key: "liquid-check" },
  { path: "/snippets", key: "snippets" },
  { path: "/snippets/announcement-bar", key: "snippet" },
  { path: "/library", key: "library" },
  { path: "/library/announcement-bar", key: "library-item" },
  { path: "/guides", key: "guides" },
  { path: "/guides/countdown-timer-on-dawn", key: "guide" },
  { path: "/packs", key: "packs" },
  { path: "/packs/product-page-conversion", key: "pack" },
  { path: "/playground", key: "playground", shot: true },
  { path: "/install", key: "install" },
  { path: "/ebooks", key: "ebooks" },
  { path: "/prompts", key: "prompts" },
  { path: "/skills", key: "skills" },
  { path: "/search?q=vpn", key: "search" },
  { path: "/contact", key: "contact" },
  { path: "/about", key: "about" },
  { path: "/how-we-test", key: "how-we-test" },
  { path: "/how-it-works", key: "how-it-works" },
  { path: "/faq", key: "faq" },
  { path: "/privacy-policy", key: "privacy" },
  { path: "/terms", key: "terms" },
  { path: "/refund-policy", key: "refund-policy" },
];

const viewports = full
  ? [{ name: "iphone-390", width: 390, height: 844, mobile: true, dpr: 2, ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" }]
  : [
      { name: "android-360", width: 360, height: 800, mobile: true, dpr: 2, ua: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36" },
      { name: "iphone-390", width: 390, height: 844, mobile: true, dpr: 2, ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" },
      { name: "tablet-768", width: 768, height: 1024, mobile: true, dpr: 2, ua: "Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" },
      { name: "desktop-1440", width: 1440, height: 1000, mobile: false, dpr: 1, ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36" },
    ];

async function sitemapRoutes() {
  const xml = await (await fetch(`${baseUrl}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>https:\/\/gplmart\.com([^<]*)<\/loc>/g)].map((match, index) => ({
    path: match[1] || "/",
    key: `full-${index}`,
  }));
}

async function auditRoute(cdp, viewport, route) {
  await cdp.send("Emulation.setDeviceMetricsOverride", { width: viewport.width, height: viewport.height, deviceScaleFactor: viewport.dpr, mobile: viewport.mobile });
  if (viewport.ua) await cdp.send("Emulation.setUserAgentOverride", { userAgent: viewport.ua });
  cdp.resetObservers();
  await navigate(cdp, baseUrl + route.path);
  const audit = await evaluate(cdp, descriptorScript());
  if (audit.h1.count !== 1) {
    await sleep(700);
    audit.h1 = await evaluate(cdp, `({
      count: [...document.querySelectorAll('h1')].filter((el) => {
        const style = getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) !== 0 && rect.width > 0 && rect.height > 0;
      }).length,
      texts: [...document.querySelectorAll('h1')].filter((el) => {
        const style = getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) !== 0 && rect.width > 0 && rect.height > 0;
      }).map((h) => h.innerText.trim()).slice(0, 5),
    })`);
    audit.h1Rechecked = true;
  }
  audit.networkFailures = cdp.networkFailures.slice(0, 20);
  audit.exceptions = cdp.exceptions.slice(0, 20);
  audit.consoleErrors = cdp.consoleErrors.slice(0, 20);
  if (route.shot && !full) audit.screenshot = await capture(cdp, `${viewport.name}-${route.key}`);
  return audit;
}

function summarizeAudits(audits) {
  const summary = {
    pagesScanned: audits.length,
    horizontalOverflow: [],
    h1Problems: [],
    unlabelledControls: [],
    buttonsWithoutNames: [],
    linksWithoutNames: [],
    tableProblems: [],
    clippedPreBlocks: [],
    networkFailures: [],
    exceptions: [],
    consoleErrors: [],
    missingViewport: [],
    missingCanonical: [],
    controlsUnder16px: [],
    smallTargetPages: [],
  };
  for (const audit of audits) {
    const label = `${audit.path} @${audit.viewport.width}`;
    if (audit.fatal) {
      summary.exceptions.push({ label, exceptions: [audit.fatal] });
      continue;
    }
    if (audit.document.horizontalOverflow) summary.horizontalOverflow.push({ label, offenders: audit.overflowOffenders.slice(0, 5), scrollWidth: audit.document.scrollWidth, clientWidth: audit.document.clientWidth });
    if (audit.h1.count !== 1) summary.h1Problems.push({ label, count: audit.h1.count, texts: audit.h1.texts });
    if (audit.accessibility.unlabelledControls.length) summary.unlabelledControls.push({ label, controls: audit.accessibility.unlabelledControls.slice(0, 5) });
    if (audit.accessibility.buttonsWithoutNames.length) summary.buttonsWithoutNames.push({ label, buttons: audit.accessibility.buttonsWithoutNames.slice(0, 5) });
    if (audit.accessibility.linksWithoutNames.length) summary.linksWithoutNames.push({ label, links: audit.accessibility.linksWithoutNames.slice(0, 5) });
    if (audit.tables.problematicTables.length) summary.tableProblems.push({ label, tables: audit.tables.problematicTables });
    if (audit.code.clippedPreBlocks.length) summary.clippedPreBlocks.push({ label, blocks: audit.code.clippedPreBlocks });
    if (audit.networkFailures.length) summary.networkFailures.push({ label, failures: audit.networkFailures.slice(0, 5) });
    if (audit.exceptions.length) summary.exceptions.push({ label, exceptions: audit.exceptions.slice(0, 5) });
    if (audit.consoleErrors.length) summary.consoleErrors.push({ label, errors: audit.consoleErrors.slice(0, 5) });
    if (!audit.meta.viewport) summary.missingViewport.push(label);
    const indexable = !/noindex/i.test(audit.meta.robots);
    if (!audit.meta.canonical && indexable) summary.missingCanonical.push(label);
    if (audit.forms.controlsUnder16pxCount && audit.viewport.width < 768) summary.controlsUnder16px.push({ label, count: audit.forms.controlsUnder16pxCount, controls: audit.forms.controlsUnder16px.slice(0, 5) });
    if (audit.accessibility.smallNonInlineTargets) summary.smallTargetPages.push({ label, count: audit.accessibility.smallNonInlineTargets, examples: audit.accessibility.smallTargets.filter((target) => !target.inline).slice(0, 5) });
  }
  return summary;
}

async function auditMobileInteractions(cdp) {
  const viewport = viewports.find((item) => item.name === "iphone-390") ?? viewports[0];
  await cdp.send("Emulation.setDeviceMetricsOverride", { width: viewport.width, height: viewport.height, deviceScaleFactor: viewport.dpr, mobile: viewport.mobile });
  if (viewport.ua) await cdp.send("Emulation.setUserAgentOverride", { userAgent: viewport.ua });
  const report = {};

  await navigate(cdp, `${baseUrl}/`);
  await evaluate(cdp, `document.querySelector('button[aria-label="Open menu"]')?.click()`);
  await sleep(250);
  report.mobileNavigation = await evaluate(cdp, `(() => {
    const menu = document.querySelector('#mobile-menu');
    const rect = menu?.getBoundingClientRect();
    const links = [...(menu?.querySelectorAll('a') ?? [])].map((a) => ({ text: a.innerText.trim(), href: a.getAttribute('href'), height: Math.round(a.getBoundingClientRect().height) }));
    return {
      exists: Boolean(menu),
      visible: Boolean(menu && rect && rect.width > 0 && rect.height > 0),
      width: Math.round(rect?.width ?? 0),
      viewportWidth: window.innerWidth,
      right: Math.round(rect?.right ?? 0),
      left: Math.round(rect?.left ?? 0),
      links,
      hasEscapeClose: true,
      horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    };
  })()`);
  report.mobileNavigation.screenshot = await capture(cdp, "iphone-390-mobile-menu-open");
  await evaluate(cdp, `document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`);
  await sleep(180);
  report.mobileNavigation.closesWithEscape = await evaluate(cdp, `!document.querySelector('#mobile-menu')`);

  await evaluate(cdp, `document.querySelector('button[aria-label="Search articles"]')?.click()`);
  await sleep(220);
  report.mobileSearch = await evaluate(cdp, `(() => {
    const input = document.querySelector('form input[placeholder*="Search"]');
    const form = input?.closest('form');
    const rect = input?.getBoundingClientRect();
    const formRect = form?.getBoundingClientRect();
    return {
      inputExists: Boolean(input),
      inputLabelled: Boolean(input && (input.getAttribute('aria-label') || input.labels?.length)),
      fontSize: input ? Number.parseFloat(getComputedStyle(input).fontSize) : 0,
      inputLeft: Math.round(rect?.left ?? -1),
      inputRight: Math.round(rect?.right ?? -1),
      formLeft: Math.round(formRect?.left ?? -1),
      formRight: Math.round(formRect?.right ?? -1),
      viewportWidth: window.innerWidth,
      horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    };
  })()`);
  report.mobileSearch.screenshot = await capture(cdp, "iphone-390-header-search-open");

  await navigate(cdp, `${baseUrl}/tools/calculators/business/profit-margin`, "#revenue");
  report.calculatorInput = await evaluate(cdp, `(() => {
    const input = document.querySelector('#revenue');
    const rect = input?.getBoundingClientRect();
    return {
      exists: Boolean(input),
      fontSize: input ? Number.parseFloat(getComputedStyle(input).fontSize) : 0,
      height: Math.round(rect?.height ?? 0),
      width: Math.round(rect?.width ?? 0),
      viewportWidth: window.innerWidth,
      keyboardType: input?.inputMode || input?.type || '',
    };
  })()`);

  await navigate(cdp, `${baseUrl}/products/shopify-liquid-code-bundle`);
  await evaluate(cdp, `[...document.querySelectorAll('button')].find((button) => button.textContent.includes('Add to cart'))?.click()`);
  await sleep(350);
  const addPromptVisible = await evaluate(cdp, `document.body.innerText.includes('Added to cart')`);
  await navigate(cdp, `${baseUrl}/cart`);
  report.cartFlow = await evaluate(cdp, `(() => ({
    addPromptVisible: ${JSON.stringify(addPromptVisible)},
    itemVisible: document.body.innerText.includes('Shopify Liquid Code Bundle'),
    horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    quantityControls: [...document.querySelectorAll('button[aria-label*="quantity"]')].map((button) => Math.round(button.getBoundingClientRect().height)),
    removeControlHeight: Math.round(document.querySelector('button[aria-label^="Remove"]')?.getBoundingClientRect().height ?? 0),
  }))()`);
  report.cartFlow.screenshot = await capture(cdp, "iphone-390-cart-filled");
  await evaluate(cdp, `document.querySelector('button[aria-label="Increase quantity"]')?.click()`);
  await sleep(220);
  report.cartFlow.quantityIncreaseWorks = await evaluate(cdp, `(localStorage.getItem('gplmart_cart_v1') ?? '').includes('"qty":2')`);
  await evaluate(cdp, `[...document.querySelectorAll('button')].find((button) => button.textContent.includes('Proceed to checkout'))?.click()`);
  await sleep(900);
  report.checkoutFlow = await evaluate(cdp, `(() => ({
    reachedCheckout: location.pathname === '/checkout',
    h1: document.querySelector('h1')?.textContent?.trim() ?? '',
    horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    fields: [...document.querySelectorAll('input')].map((input) => ({
      type: input.type,
      labelled: Boolean(input.labels?.length || input.getAttribute('aria-label') || input.getAttribute('aria-labelledby')),
      autocomplete: input.autocomplete,
      fontSize: Number.parseFloat(getComputedStyle(input).fontSize),
      height: Math.round(input.getBoundingClientRect().height),
    })),
    paymentButtonVisible: document.body.innerText.includes('Continue to secure payment'),
  }))()`);
  report.checkoutFlow.screenshot = await capture(cdp, "iphone-390-checkout-filled");

  return report;
}

async function main() {
  const wsUrl = await waitForDebugger();
  const cdp = new Cdp(wsUrl);
  await cdp.connect();
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Network.enable");

  const routes = full ? await sitemapRoutes() : representativeRoutes;
  const audits = [];
  for (const viewport of viewports) {
    for (const route of routes) {
      try {
        audits.push(await auditRoute(cdp, viewport, route));
      } catch (error) {
        audits.push({ path: route.path, viewport: { width: viewport.width, height: viewport.height }, fatal: String(error).slice(0, 500), networkFailures: [], exceptions: [String(error)], consoleErrors: [] });
      }
    }
  }

  const interactions = full ? {} : await auditMobileInteractions(cdp);
  const summary = summarizeAudits(audits);
  const output = { baseUrl, full, generatedAt: new Date().toISOString(), routesScanned: routes.length, viewportCount: viewports.length, summary, interactions, audits };
  fs.writeFileSync(outputFile, JSON.stringify(output, null, 2));
  console.log(JSON.stringify({ outputFile, screenshotDir, baseUrl, full, routesScanned: routes.length, audits: audits.length, summary }, null, 2));

  cdp.close();
  chrome.kill();
  try {
    fs.rmSync(userDir, { recursive: true, force: true });
  } catch {}
}

process.on("exit", () => {
  try { chrome.kill(); } catch {}
});

main().catch((error) => {
  console.error(error);
  try { chrome.kill(); } catch {}
  process.exit(1);
});
