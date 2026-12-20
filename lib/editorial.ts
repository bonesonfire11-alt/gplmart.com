/** Editorial taxonomy shared across reviews, comparisons, roundups and guides. */

export const topics = [
  {
    slug: "ai-tools",
    name: "AI Tools",
    description: "ChatGPT, Perplexity, Midjourney and the fast-moving world of AI software - tested, compared and explained for Indian users.",
  },
  {
    slug: "vpn-privacy",
    name: "VPN & Privacy",
    description: "VPN reviews, speed tests on Indian broadband, streaming unblocking and privacy guides.",
  },
  {
    slug: "security",
    name: "Security & Antivirus",
    description: "Antivirus, password managers and online safety - with a focus on the threats Indian users actually face, like UPI fraud.",
  },
  {
    slug: "video-creativity",
    name: "Video & Creativity",
    description: "Video editors, design tools and content-creation software for YouTubers, editors and creators.",
  },
  {
    slug: "office-productivity",
    name: "Office & Productivity",
    description: "Microsoft Office, Microsoft 365, PDF tools, note-taking and productivity software - licences explained honestly.",
  },
  {
    slug: "streaming-entertainment",
    name: "Streaming & Entertainment",
    description: "OTT subscriptions, music streaming and gaming services - what is worth paying for in India.",
  },
  {
    slug: "developer-tools",
    name: "Developer Tools",
    description: "Code editors, AI coding assistants, hosting and dev utilities reviewed by working developers.",
  },
  {
    slug: "ecommerce-business",
    name: "E-commerce & Business",
    description: "Shopify, e-commerce tools, and the software behind running an online business in India.",
  },
] as const;

export type TopicSlug = (typeof topics)[number]["slug"];

export function getTopic(slug: string) {
  return topics.find((t) => t.slug === slug);
}
