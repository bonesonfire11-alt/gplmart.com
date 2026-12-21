/** Editorial taxonomy shared across reviews, comparisons, roundups and guides. */

export const topics = [
  {
    slug: "open-source",
    name: "Open Source & Free Alternatives",
    description: "Free and open-source software that replaces expensive subscriptions - honest comparisons, licensing explained, and what you actually give up.",
  },
  {
    slug: "ai-tools",
    name: "AI Tools",
    description: "ChatGPT, Claude, Gemini, Perplexity, Midjourney and the fast-moving world of AI software - tested, compared and explained.",
  },
  {
    slug: "vpn-privacy",
    name: "VPN & Privacy",
    description: "VPN reviews, speed tests, streaming unblocking and no-nonsense privacy guides.",
  },
  {
    slug: "security",
    name: "Security & Antivirus",
    description: "Antivirus, password managers and online safety - what actually protects you and what is marketing noise.",
  },
  {
    slug: "video-creativity",
    name: "Video & Creativity",
    description: "Video editors, design tools and content-creation software for YouTubers, editors and creators.",
  },
  {
    slug: "office-productivity",
    name: "Office & Productivity",
    description: "Microsoft 365, Google Workspace, PDF tools, note-taking and productivity software - pricing and licenses explained honestly.",
  },
  {
    slug: "streaming-entertainment",
    name: "Streaming & Entertainment",
    description: "Streaming services, music platforms and gaming subscriptions - what is actually worth paying for.",
  },
  {
    slug: "developer-tools",
    name: "Developer Tools",
    description: "Code editors, AI coding assistants, hosting and dev utilities reviewed by working developers.",
  },
  {
    slug: "ecommerce-business",
    name: "E-commerce & Business",
    description: "Shopify, ecommerce platforms and the software behind running an online business.",
  },
  {
    slug: "ai-video",
    name: "AI Video & Image Generation",
    description: "AI video generators, image models, avatar and voice tools - tested output quality, real pricing and honest use cases.",
  },
  {
    slug: "hosting-web",
    name: "Hosting & Websites",
    description: "Web hosting, domains, WordPress and site builders - speed tests, uptime, renewal pricing traps and setup guides.",
  },
  {
    slug: "mobile-apps",
    name: "Mobile & Apps",
    description: "iOS and Android apps, productivity tools and mobile utilities - what is worth installing and paying for.",
  },
  {
    slug: "tech-guides",
    name: "Tech How-Tos & Explainers",
    description: "Practical how-to guides, explainers and troubleshooting for everyday software and internet life.",
  },
] as const;

export type TopicSlug = (typeof topics)[number]["slug"];

export function getTopic(slug: string) {
  return topics.find((t) => t.slug === slug);
}
