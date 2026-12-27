export const siteConfig = {
  name: "GPLMart",
  description:
    "GPLMart is an independent technology publication for US and international readers - in-depth software reviews, AI tool comparisons, ranked roundups and practical guides across AI, hosting, VPN, security, streaming and more - plus a store of original digital products.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://gplmart.com").replace(/\/$/, ""),
  announcement: process.env.NEXT_PUBLIC_ANNOUNCEMENT || "",
  contactEmail: null as string | null,
} as const;

export const mainNav = [
  { href: "/blog", label: "Latest" },
  { href: "/trending", label: "Trending" },
  { href: "/topics/future", label: "The Future" },
  { href: "/reviews", label: "Reviews" },
  { href: "/best", label: "Best Of" },
  { href: "/topics", label: "Topics" },
  { href: "/tools", label: "Free Tools" },
  { href: "/products", label: "Products" },
] as const;

export const footerLinks = {
  Sections: [
    { href: "/trending", label: "Trending" },
    { href: "/topics/future", label: "The Future" },
    { href: "/reviews", label: "Reviews" },
    { href: "/compare", label: "Comparisons" },
    { href: "/best", label: "Best Of roundups" },
    { href: "/blog", label: "All articles" },
    { href: "/topics", label: "Topics" },
    { href: "/authors", label: "Our authors" },
  ],
  Company: [
    { href: "/about", label: "About" },
    { href: "/how-we-test", label: "How we test" },
    { href: "/editorial-policy", label: "Editorial policy" },
    { href: "/contact", label: "Contact" },
    { href: "/updates", label: "Updates" },
    { href: "/products", label: "Digital products" },
  ],
  Resources: [
    { href: "/access", label: "My downloads" },
    { href: "/tools", label: "Free tools" },
    { href: "/tools/subscription-calculator", label: "Subscription calculator" },
    { href: "/search", label: "Search articles" },
    { href: "/feed.xml", label: "RSS feed" },
    { href: "/prompts", label: "Free prompts" },
    { href: "/cart", label: "Cart" },
    { href: "/dashboard", label: "Dashboard" },
  ],
  "Shopify tools": [
    { href: "/shopify", label: "All Shopify tools" },
    { href: "/snippets", label: "Liquid snippets" },
    { href: "/playground", label: "Liquid playground" },
    { href: "/packs", label: "Snippet packs" },
    { href: "/tools/liquid-check", label: "Liquid checker" },
  ],
  Policies: [
    { href: "/licensing", label: "Licensing" },
    { href: "/refund-policy", label: "Refund policy" },
    { href: "/privacy-policy", label: "Privacy policy" },
    { href: "/terms", label: "Terms" },
    { href: "/disclaimer", label: "Disclaimer" },
    { href: "/copyright", label: "Copyright" },
  ],
} as const;
export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
