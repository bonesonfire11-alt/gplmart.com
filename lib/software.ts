import "server-only";

/**
 * Software license catalog - per-product pricing in INR paise.
 * Orders reuse the orders table with plan = `sw_<slug>`; keys/accounts are
 * fulfilled manually (WhatsApp/email) until a supplier API is connected.
 */

export interface SoftwareProduct {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  /** Price in INR paise (server-authoritative). */
  pricePaise: number;
  /** What the customer receives. */
  delivery: "license-key" | "account" | "file";
  features: string[];
  badge?: string;
  popular?: boolean;
}

export const softwareCategories = [
  "Video & Photo",
  "Design & Docs",
  "Office & OS",
  "VPN & Security",
  "AI Tools",
  "Plugins & Extensions",
] as const;

export const software: readonly SoftwareProduct[] = [
  // ---- Video & Photo ----
  {
    slug: "filmora-pro-1yr",
    name: "Wondershare Filmora Pro",
    tagline: "Full video editor for Windows & Mac - 1 year license",
    description:
      "The creator favourite for YouTube, reels and promos. Full pro features: motion tracking, keyframing, colour grading, screen recorder and AI tools. Genuine license key delivered after payment.",
    category: "Video & Photo",
    pricePaise: 149900,
    delivery: "license-key",
    badge: "Best Seller",
    popular: true,
    features: [
      "1-year license - Windows & Mac",
      "Motion tracking, keyframing, colour grading",
      "Screen recorder + AI audio denoise",
      "Instant key delivery",
    ],
  },
  {
    slug: "filmora-pro-lifetime",
    name: "Wondershare Filmora Pro Lifetime",
    tagline: "Pay once, edit forever - lifetime license",
    description:
      "The lifetime deal for serious creators. Every Filmora Pro feature, forever - no renewals, no subscriptions. Same genuine license key, delivered after payment.",
    category: "Video & Photo",
    pricePaise: 399900,
    delivery: "license-key",
    features: ["Lifetime license - no expiry", "All Pro features included", "Free major updates", "Instant key delivery"],
  },
  {
    slug: "filmora-screen-recorder",
    name: "Filmora Screen Recorder",
    tagline: "Record screen + webcam + mic - 1 year",
    description:
      "Clean screen recordings for tutorials, demos and courses. Webcam overlay, system audio and annotation tools included.",
    category: "Video & Photo",
    pricePaise: 79900,
    delivery: "license-key",
    features: ["Screen + webcam recording", "System & mic audio", "Annotation tools", "1-year license"],
  },
  {
    slug: "pixcut-pro-1yr",
    name: "PixCut Pro",
    tagline: "AI photo editor & background remover - 1 year",
    description:
      "One-click background removal, AI retouch, batch editing and templates. Popular with sellers and social creators.",
    category: "Video & Photo",
    pricePaise: 129900,
    delivery: "license-key",
    features: ["AI background remover", "Batch photo editing", "Templates & effects", "1-year license"],
  },
  {
    slug: "hitpaw-photo-ai",
    name: "HitPaw Photo AI",
    tagline: "AI photo enhancer & object remover - 1 year",
    description:
      "Unblur, denoise, restore old photos and remove objects with AI. Great for product photos and old family pictures.",
    category: "Video & Photo",
    pricePaise: 99900,
    delivery: "license-key",
    features: ["AI photo unblur/denoise", "Object & watermark remover", "Old photo restoration", "1-year license"],
  },
  // ---- Design & Docs ----
  {
    slug: "canva-pro-1yr",
    name: "Canva Pro",
    tagline: "Premium templates, brand kit & background remover - 1 year",
    description:
      "The design tool millions use. Pro unlocks premium templates, brand kit, background remover, magic resize and stock assets. Account credentials delivered after payment.",
    category: "Design & Docs",
    pricePaise: 499900,
    delivery: "account",
    badge: "Best Seller",
    popular: true,
    features: [
      "Premium templates & elements",
      "Brand kit + magic resize",
      "Background remover",
      "1-year access - login delivered",
    ],
  },
  {
    slug: "canva-pro-teams",
    name: "Canva Pro for Teams (5 seats)",
    tagline: "Canva Pro for small teams & agencies",
    description:
      "Canva Pro for up to 5 team members - shared brand kit, approval workflows and team folders. Ideal for agencies and small businesses.",
    category: "Design & Docs",
    pricePaise: 999900,
    delivery: "account",
    features: ["5 Pro seats", "Shared brand kit", "Approval workflows", "Team folders"],
  },
  {
    slug: "capcut-pro-1yr",
    name: "CapCut Pro",
    tagline: "Premium effects, templates & no watermark - 1 year",
    description:
      "CapCut Pro unlocks premium effects, templates, 4K export and removes the watermark. Perfect companion to Filmora.",
    category: "Video & Photo",
    pricePaise: 89900,
    delivery: "account",
    features: ["No watermark exports", "Premium effects & templates", "4K export", "1-year access"],
  },
  // ---- Office & OS ----
  {
    slug: "ms-office-365-1yr",
    name: "Microsoft 365 Personal",
    tagline: "Word, Excel, PowerPoint, Outlook + 1TB OneDrive - 1 year",
    description:
      "Full Microsoft 365 for one user: desktop apps, 1TB cloud storage, Outlook email and continuous updates. Genuine license delivered after payment.",
    category: "Office & OS",
    pricePaise: 449900,
    delivery: "license-key",
    badge: "Popular",
    popular: true,
    features: ["Word, Excel, PowerPoint, Outlook", "1TB OneDrive storage", "Works on 5 devices", "1-year subscription"],
  },
  {
    slug: "office-2021-perpetual",
    name: "Office 2021 (Perpetual)",
    tagline: "One-time purchase - Word, Excel, PowerPoint forever",
    description:
      "Buy once, own forever. Office 2021 Home & Business for Windows/Mac - no subscription, no expiry. Ideal for users who hate renewals.",
    category: "Office & OS",
    pricePaise: 399900,
    delivery: "license-key",
    features: ["One-time perpetual license", "Word, Excel, PowerPoint", "Windows & Mac", "No subscription"],
  },
  {
    slug: "windows-11-pro-key",
    name: "Windows 11 Pro License",
    tagline: "Genuine activation key - one-time purchase",
    description:
      "Activate Windows 11 Pro on your PC. Genuine digital license - BitLocker, Remote Desktop and domain join included. Delivered after payment.",
    category: "Office & OS",
    pricePaise: 89900,
    delivery: "license-key",
    features: ["Genuine activation key", "BitLocker + Remote Desktop", "One-time purchase", "Quick activation guide"],
  },
  {
    slug: "windows-10-pro-key",
    name: "Windows 10 Pro License",
    tagline: "Genuine activation key for older PCs - one-time",
    description:
      "Windows 10 Pro license for machines that can't run Windows 11. Genuine key, one-time purchase, delivered after payment.",
    category: "Office & OS",
    pricePaise: 69900,
    delivery: "license-key",
    features: ["Genuine activation key", "For pre-2018 PCs", "One-time purchase", "Quick activation guide"],
  },
  // ---- VPN & Security ----
  {
    slug: "nordvpn-1yr",
    name: "NordVPN",
    tagline: "Fast, secure VPN - 1 year (up to 10 devices)",
    description:
      "Industry-leading VPN with Threat Protection, Meshnet and 7,000+ servers. Works on all devices - delivered after payment.",
    category: "VPN & Security",
    pricePaise: 99900,
    delivery: "account",
    popular: true,
    features: ["10 simultaneous devices", "Threat Protection ad-blocker", "No-logs audited", "Global servers"],
  },
  {
    slug: "expressvpn-1yr",
    name: "ExpressVPN",
    tagline: "Blazing-fast VPN - 1 year",
    description:
      "The fastest VPN for streaming and browsing. Lightway protocol, split tunnelling, works on 8 devices.",
    category: "VPN & Security",
    pricePaise: 89900,
    delivery: "account",
    features: ["8 simultaneous devices", "Lightning-fast Lightway protocol", "Unblocks streaming", "30-day guarantee"],
  },
  {
    slug: "surfshark-2yr",
    name: "Surfshark VPN",
    tagline: "Unlimited devices VPN - 2 years",
    description:
      "Best value VPN - unlimited device connections, CleanWeb ad-blocker and MultiHop. Two-year plan for the lowest per-month cost.",
    category: "VPN & Security",
    pricePaise: 149900,
    delivery: "account",
    badge: "Best Value",
    features: ["Unlimited devices", "2-year plan", "CleanWeb + MultiHop", "Lowest price/year"],
  },
  {
    slug: "kaspersky-premium-1yr",
    name: "Kaspersky Premium",
    tagline: "Antivirus + VPN + password manager - 1 year",
    description:
      "Full security suite: antivirus, VPN, password manager and identity protection in one license.",
    category: "VPN & Security",
    pricePaise: 69900,
    delivery: "license-key",
    features: ["Antivirus + VPN", "Password manager", "Identity protection", "1-year license"],
  },
  // ---- AI Tools ----
  {
    slug: "chatgpt-plus-1mo",
    name: "ChatGPT Plus",
    tagline: "GPT-4o, DALL-E, Advanced Data Analysis - 1 month",
    description:
      "Monthly ChatGPT Plus subscription - GPT-4o, image generation, file analysis and faster responses. Account access delivered after payment.",
    category: "AI Tools",
    pricePaise: 199900,
    delivery: "account",
    features: ["GPT-4o access", "DALL-E image generation", "File & data analysis", "Priority speed"],
  },
  {
    slug: "perplexity-pro-1yr",
    name: "Perplexity Pro",
    tagline: "AI search with citations - 1 year",
    description:
      "Perplexity Pro gives you GPT-4/Claude access, unlimited Pro searches and file uploads. Great for research and writing.",
    category: "AI Tools",
    pricePaise: 99900,
    delivery: "account",
    features: ["Pro search + citations", "GPT-4 & Claude models", "File uploads", "1-year access"],
  },
  {
    slug: "midjourney-basic-1mo",
    name: "Midjourney Basic",
    tagline: "AI art generation - 1 month",
    description:
      "Midjourney Basic plan - 3.3 hours of fast GPU time per month for AI image generation. Account access delivered after payment.",
    category: "AI Tools",
    pricePaise: 149900,
    delivery: "account",
    features: ["Fast GPU time monthly", "Commercial rights", "Discord community access", "Stealth mode option"],
  },
  // ---- Plugins & Extensions ----
  {
    slug: "grammarly-premium-1yr",
    name: "Grammarly Premium",
    tagline: "Advanced grammar, tone & plagiarism - 1 year",
    description:
      "Grammarly Premium checks grammar, tone, clarity and plagiarism across apps and websites. Essential for writers and students.",
    category: "Plugins & Extensions",
    pricePaise: 59900,
    delivery: "account",
    features: ["Grammar & tone detection", "Plagiarism checker", "Works everywhere", "1-year access"],
  },
  {
    slug: "adobe-photoshop-1yr",
    name: "Adobe Photoshop",
    tagline: "Photo editing industry standard - 1 year",
    description:
      "Adobe Photoshop single-app plan - the industry-standard photo editor with AI features (Generative Fill, Neural Filters).",
    category: "Design & Docs",
    pricePaise: 899900,
    delivery: "license-key",
    features: ["Generative Fill AI", "Neural Filters", "Desktop + iPad", "1-year plan"],
  },
  {
    slug: "adobe-premiere-pro-1yr",
    name: "Adobe Premiere Pro",
    tagline: "Professional video editing - 1 year",
    description:
      "The pro video editor used by YouTubers and filmmakers. Multi-cam, colour tools, audio essentials and AI features.",
    category: "Video & Photo",
    pricePaise: 899900,
    delivery: "license-key",
    features: ["Multi-cam editing", "Colour grading", "Audio essentials", "1-year plan"],
  },
];

export function getSoftware(slug: string): SoftwareProduct | undefined {
  return software.find((p) => p.slug === slug);
}

export function softwareByCategory(): { category: string; items: SoftwareProduct[] }[] {
  return softwareCategories.map((c) => ({ category: c, items: software.filter((p) => p.category === c) })).filter((g) => g.items.length > 0);
}

export const softwarePlan = (slug: string) => `sw_${slug}`;
export const isSoftwarePlan = (plan: string) => plan.startsWith("sw_");
