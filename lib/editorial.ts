/** Editorial taxonomy shared across reviews, comparisons, roundups and guides. */

export const topics = [
  {
    slug: "open-source",
    color: "#16a34a",
    name: "Open Source & Free Alternatives",
    description: "Free and open-source software that replaces expensive subscriptions - honest comparisons, licensing explained, and what you actually give up.",
  },
  {
    slug: "ai-tools",
    color: "#7c3aed",
    name: "AI Tools",
    description: "ChatGPT, Claude, Gemini, Perplexity, Midjourney and the fast-moving world of AI software - tested, compared and explained.",
  },
  {
    slug: "vpn-privacy",
    color: "#2563eb",
    name: "VPN & Privacy",
    description: "VPN reviews, speed tests, streaming unblocking and no-nonsense privacy guides.",
  },
  {
    slug: "security",
    color: "#059669",
    name: "Security & Antivirus",
    description: "Antivirus, password managers and online safety - what actually protects you and what is marketing noise.",
  },
  {
    slug: "video-creativity",
    color: "#ea580c",
    name: "Video & Creativity",
    description: "Video editors, design tools and content-creation software for YouTubers, editors and creators.",
  },
  {
    slug: "office-productivity",
    color: "#0d9488",
    name: "Office & Productivity",
    description: "Microsoft 365, Google Workspace, PDF tools, note-taking and productivity software - pricing and licenses explained honestly.",
  },
  {
    slug: "streaming-entertainment",
    color: "#dc2626",
    name: "Streaming & Entertainment",
    description: "Streaming services, music platforms and gaming subscriptions - what is actually worth paying for.",
  },
  {
    slug: "developer-tools",
    color: "#4f46e5",
    name: "Developer Tools",
    description: "Code editors, AI coding assistants, hosting and dev utilities reviewed by working developers.",
  },
  {
    slug: "ecommerce-business",
    color: "#d97706",
    name: "E-commerce & Business",
    description: "Shopify, ecommerce platforms and the software behind running an online business.",
  },
  {
    slug: "ai-video",
    color: "#db2777",
    name: "AI Video & Image Generation",
    description: "AI video generators, image models, avatar and voice tools - tested output quality, real pricing and honest use cases.",
  },
  {
    slug: "hosting-web",
    color: "#0891b2",
    name: "Hosting & Websites",
    description: "Web hosting, domains, WordPress and site builders - speed tests, uptime, renewal pricing traps and setup guides.",
  },
  {
    slug: "mobile-apps",
    color: "#65a30d",
    name: "Mobile & Apps",
    description: "iOS and Android apps, productivity tools and mobile utilities - what is worth installing and paying for.",
  },
  {
    slug: "tech-guides",
    color: "#c2410c",
    name: "Tech How-Tos & Explainers",
    description: "Practical how-to guides, explainers and troubleshooting for everyday software and internet life.",
  },
  {
    slug: "future",
    color: "#9333ea",
    name: "The Future",
    description: "What comes next - AI, computing, companies and products over the next 2-10 years. Evidence-based forecasts, not science fiction.",
  },
] as const;

export type TopicSlug = (typeof topics)[number]["slug"];

export function getTopic(slug: string) {
  return topics.find((t) => t.slug === slug);
}
