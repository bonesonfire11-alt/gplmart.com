#!/usr/bin/env node
/**
 * Weekly newsletter digest - emails subscribers the week's new articles.
 *
 * Reads leads from Supabase, compiles articles published in the last 7 days,
 * sends a publication-styled digest via Resend. No-ops gracefully when
 * RESEND_API_KEY or Supabase credentials are not configured, so the workflow
 * is safe to run before email is set up.
 *
 * Env: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, EMAIL_FROM
 */
import fs from "node:fs";
import path from "node:path";

const SUPA_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPA_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const RESEND_KEY = process.env.RESEND_API_KEY || "";
const FROM = process.env.EMAIL_FROM || "GPLMart <hello@gplmart.com>";
const BASE = (process.env.NEXT_PUBLIC_SITE_URL || "https://gplmart.com").replace(/\/$/, "");

const TOPIC_LABELS = {
  "open-source": "Open Source", "ai-tools": "AI Tools", "ai-video": "AI Video", "hosting-web": "Hosting",
  "vpn-privacy": "VPN & Privacy", security: "Security", "video-creativity": "Video & Creativity",
  "office-productivity": "Productivity", "streaming-entertainment": "Streaming", "developer-tools": "Dev Tools",
  "ecommerce-business": "E-commerce", "mobile-apps": "Mobile", "tech-guides": "Tech Guides", future: "The Future",
};

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function weekArticles() {
  const dir = "content/articles";
  const cutoff = Date.now() - 7 * 24 * 3600e3;
  const out = [];
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json"))) {
    try {
      const a = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
      const t = new Date(a.publishedAt).getTime();
      if (t >= cutoff && t <= Date.now() + 60_000) out.push(a);
    } catch {}
  }
  return out.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1)).slice(0, 12);
}

async function fetchLeads() {
  const res = await fetch(`${SUPA_URL}/rest/v1/leads?select=email&limit=5000`, {
    headers: { apikey: SUPA_KEY, Authorization: `Bearer ${SUPA_KEY}` },
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`leads fetch ${res.status}`);
  const rows = await res.json();
  return rows.map((r) => r.email).filter((e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e));
}

function digestHtml(articles, recipientEmail) {
  const items = articles
    .map((a) => {
      const label = TOPIC_LABELS[a.topic] || a.topic;
      const cover = a.coverImage ? `${BASE}${a.coverImage}` : `${BASE}/img/articles/${a.slug}.svg`;
      return `
      <tr><td style="padding:0 0 28px 0">
        <a href="${BASE}/blog/${a.slug}" style="text-decoration:none;color:inherit">
          <img src="${cover}" width="560" alt="" style="width:100%;max-width:560px;border-radius:8px;display:block" />
          <p style="margin:12px 0 4px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#8ab4f8;font-weight:bold">${escapeHtml(label)}</p>
          <h2 style="margin:0 0 6px;font-size:20px;line-height:1.3;color:#202124">${escapeHtml(a.title)}</h2>
          <p style="margin:0;font-size:14px;line-height:1.6;color:#5f6368">${escapeHtml(a.excerpt)}</p>
        </a>
      </td></tr>`;
    })
    .join("");
  return `<!doctype html><html><body style="margin:0;padding:0;background:#f8f9fa;font-family:Arial,Helvetica,sans-serif">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8f9fa;padding:24px 0">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden">
        <tr><td style="background:#202124;padding:22px 32px">
          <span style="font-size:22px;font-weight:bold;color:#e8eaed">GPL<span style="color:#8ab4f8">Mart</span>.</span>
          <span style="float:right;font-size:12px;color:#9aa0a6;padding-top:6px">The week in software</span>
        </td></tr>
        <tr><td style="padding:28px 32px 8px">
          <h1 style="margin:0 0 6px;font-size:24px;color:#202124">This week's essential reading</h1>
          <p style="margin:0 0 24px;font-size:14px;color:#5f6368">${articles.length} new articles - reviews, comparisons and guides, tested and scored.</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${items}</table>
        </td></tr>
        <tr><td style="padding:20px 32px;border-top:1px solid #e8eaed">
          <p style="margin:0;font-size:11px;color:#9aa0a6;line-height:1.6">
            You are receiving this because you subscribed at gplmart.com. GPLMart is operated by Hexkey Infotech Private Limited, House No 1001, Phase 4, Sector 59, S.A.S. Nagar, Mohali, Punjab 160059, India.<br/>
            <a href="${BASE}/unsubscribe?email=${encodeURIComponent(recipientEmail)}" style="color:#9aa0a6">Unsubscribe instantly</a>
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

async function sendDigest(to, subject, html) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to: [to], subject, html }),
    signal: AbortSignal.timeout(15_000),
  });
  return res.ok;
}

async function main() {
  if (!RESEND_KEY) {
    console.log("RESEND_API_KEY not set - newsletter inactive. Create a free key at resend.com and add it to GitHub secrets.");
    return;
  }
  if (!SUPA_URL || !SUPA_KEY) {
    console.log("Supabase credentials missing - cannot fetch leads.");
    return;
  }
  const articles = weekArticles();
  if (!articles.length) {
    console.log("no articles published this week - skipping digest");
    return;
  }
  const leads = await fetchLeads();
  if (!leads.length) {
    console.log("no subscribers yet - skipping digest");
    return;
  }
  console.log(`sending digest: ${articles.length} articles to ${leads.length} subscribers`);
  const subject = `${articles[0].title.length > 60 ? articles[0].title.slice(0, 57) + "..." : articles[0].title} + this week in software`;
  // html is per-recipient because of the unsubscribe link
  let sent = 0, failed = 0;
  for (const email of leads) {
    const ok = await sendDigest(email, subject, digestHtml(articles, email));
    if (ok) sent++;
    else failed++;
    await new Promise((r) => setTimeout(r, 300)); // gentle pacing for rate limits
  }
  console.log(`done: ${sent} sent, ${failed} failed`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
