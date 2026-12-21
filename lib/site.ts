export const siteConfig = {
  name: "GPLMart",
  description:
    "GPLMart is an independent technology publication for US and international readers - in-depth software reviews, AI tool comparisons, ranked roundups and practical guides across AI, hosting, VPN, security, streaming and more - plus a store of original digital products.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://gplmart.com").replace(/\/$/, ""),
  announcement: process.env.NEXT_PUBLIC_ANNOUNCEMENT || "",
  contactEmail: null as string | null,
} as const;

export const mainNav = [
  { href: "/blog", label: "Articles" },
  { href: "/reviews", label: "Reviews" },
  { href: "/compare", label: "Compare" },
  { href: "/best", label: "Best Of" },
  { href: "/topics", label: "Topics" },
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
    { href: "/how-we-test", label: "How we test" },
    { href: "/authors", label: "Our authors" },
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
