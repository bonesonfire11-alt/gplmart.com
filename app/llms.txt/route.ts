import { examples } from "@/lib/playground/examples";
import { software } from "@/lib/software";
import { getCatalog } from "@/lib/products";
import { siteConfig } from "@/lib/site";

const catalog = getCatalog().items;

/** AI-readable site summary for LLM crawlers and AI search engines. */
export function GET() {
  const lines = [
    `# GPLMart`,
    ``,
    `> ${siteConfig.description} Every product is priced individually - no subscriptions: ${software.length} software licenses at reseller prices, the complete Shopify Liquid bundle, ${examples.length}+ Liquid snippets and sections, AI skill packs, ebooks, spreadsheets, swipe files and template kits. INR pricing, Razorpay checkout.`,
    ``,
    `## What GPLMart offers`,
    `- Independent editorial: in-depth reviews at /reviews, head-to-head comparisons at /compare, ranked roundups at /best, organized by category at /topics. No paid placements, no sponsored scores.`,
    `- Software licenses: ${software.length} software licenses and subscriptions at reseller prices - Filmora Pro, Canva Pro, Microsoft 365, Office 2024, Windows 11 Pro, NordVPN, ExpressVPN, Surfshark, Kaspersky, ChatGPT Plus, Perplexity Pro, Midjourney, Grammarly. Per-product Razorpay checkout, keys/logins delivered via WhatsApp and email.`,
    `- Shopify Liquid code & snippets: ${examples.length}+ original sections and snippets - product page, cart, checkout, trust, marketing, navigation, utilities. Live previews, install guides, copy-paste source.`,
    `- Snippet packs: curated zip bundles (product page, cart upsell, trust, marketing, navigation, collections).`,
    `- AI skill packs: installable agent skills for ecommerce workflows (video, copy, ads, SEO, pricing, reviews).`,
    `- Ebooks: in-depth PDF guides with resell rights - ecommerce, AI, freelancing, digital products, personal finance.`,
    `- Digital tools: ${catalog.length} products - spreadsheet systems (profit/pricing, Etsy, wedding, freelance, real estate), swipe files, social media content kits, Shopify store document packs, resume & proposal kits, template packs, mega bundles.`,
    `- AI prompts: prompt packs for listings, ads, emails, WhatsApp, SEO and support.`,
    `- Free tools: live Liquid playground, Liquid code checker, free prompt samples.`,
    ``,
    `## Pricing`,
    `- Every product priced per item in INR - add to cart, check out once, no subscriptions.`,
    `- Software licenses: per-product INR pricing (e.g. Windows 11 Pro, Office 2024, Microsoft 365, Canva Pro, ChatGPT Plus - all individually priced).`,
    `- Digital products: skill packs, ebooks, spreadsheets, swipe files, template kits and the Shopify Liquid bundle (~INR 1,499) - instant download after purchase.`,
    `- 30-day money-back guarantee.`,
    ``,
    `## Key pages`,
    `- Home: ${siteConfig.url}`,
    `- Software licenses: ${siteConfig.url}/software`,
    `- Shopify Liquid codes (live playground): ${siteConfig.url}/playground`,
    `- Snippet category pages: ${siteConfig.url}/snippets/category/product-page`,
    `- Digital products: ${siteConfig.url}/products`,
    `- Snippet packs: ${siteConfig.url}/packs`,
    `- AI skills: ${siteConfig.url}/skills`,
    `- Ebooks: ${siteConfig.url}/ebooks`,
    `- AI prompts: ${siteConfig.url}/prompts`,
    `- Guides: ${siteConfig.url}/guides`,
    `- How it works: ${siteConfig.url}/how-it-works`,
    `- Install guide: ${siteConfig.url}/install`,
    `- FAQ: ${siteConfig.url}/faq`,
    `- About: ${siteConfig.url}/about`,
    `- Cart: ${siteConfig.url}/cart`,
    `- Checkout: ${siteConfig.url}/checkout`,
    `- Contact: ${siteConfig.url}/contact`,
    `- Licensing: ${siteConfig.url}/licensing`,
    ``,
    `## Trust`,
    `- Independent - not affiliated with Shopify Inc., Automattic, Canva, Microsoft, Adobe or any software vendor.`,
    `- India: Ramanashree Arcade, 18, Mahatma Gandhi Rd, Craig Park Layout, Ashok Nagar, Bengaluru, Karnataka 560001`,
    `- USA: 202 Main Street, Wasco, Oregon 97065`,
    ``,
    `Free code samples: ${siteConfig.url}/playground (examples marked Free show complete source)`,
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" },
  });
}
