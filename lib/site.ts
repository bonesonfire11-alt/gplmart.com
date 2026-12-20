export const siteConfig = {
  name: "GPLMart",
  description:
    "GPLMart sells software licenses and subscriptions at reseller prices - Filmora, Canva, CapCut, VPNs and AI tools - plus a library of digital products, AI skills, ebooks and Shopify Liquid code for creators and sellers.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://gplmart.com").replace(/\/$/, ""),
  announcement: process.env.NEXT_PUBLIC_ANNOUNCEMENT || "",
  contactEmail: null as string | null,
} as const;

export const mainNav = [
  { href: "/software", label: "Software" },
  { href: "/playground", label: "Shopify Liquid Codes" },
  { href: "/library", label: "Library" },
  { href: "/products", label: "Products" },
  { href: "/skills", label: "AI Skills" },
  { href: "/compare", label: "Compare" },
  { href: "/faq", label: "FAQ" },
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
