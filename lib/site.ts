export const siteConfig = {
  name: "GPLMart",
  description:
    "GPLMart is an independent software review and comparison publication for India - in-depth tested reviews, head-to-head comparisons and ranked roundups of VPNs, AI tools, editors, antivirus and productivity software - plus a store of software licenses, digital products and Shopify Liquid code at reseller prices.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://gplmart.com").replace(/\/$/, ""),
  announcement: process.env.NEXT_PUBLIC_ANNOUNCEMENT || "",
  contactEmail: null as string | null,
} as const;

export const mainNav = [
  { href: "/reviews", label: "Reviews" },
  { href: "/compare", label: "Compare" },
  { href: "/best", label: "Best Of" },
  { href: "/topics", label: "Topics" },
  { href: "/software", label: "Software" },
  { href: "/playground", label: "Liquid Codes" },
  { href: "/products", label: "Products" },
] as const;

export const footerLinks = {
  GPLMart: [
    { href: "/tools/liquid-check", label: "Free Liquid checker" },
    { href: "/prompts", label: "Free prompts" },
    { href: "/install", label: "Install guide" },
    { href: "/cart", label: "Cart" },
    { href: "/access", label: "My downloads" },
    { href: "/dashboard", label: "Dashboard" },
  ],
  Company: [
    { href: "/about", label: "About" },
    { href: "/guides", label: "Guides" },
    { href: "/compare", label: "Comparisons" },
    { href: "/contact", label: "Contact" },
    { href: "/updates", label: "Updates" },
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
