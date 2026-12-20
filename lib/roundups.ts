import type { TopicSlug } from "@/lib/editorial";
import { software } from "@/lib/software-data";

export interface RoundupPick {
  rank: number;
  /** software-catalog slug when we sell it - enables price + buy CTA. */
  productSlug?: string;
  productName: string;
  verdict: string;
  why: string;
  bestFor: string;
}

export interface Roundup {
  slug: string;
  title: string;
  keywords: string;
  excerpt: string;
  date: string;
  readMin: number;
  topic: TopicSlug;
  intro: string;
  picks: RoundupPick[];
  howWeChose: string;
  bottomLine: string;
}

export const roundups: readonly Roundup[] = [
  {
    slug: "best-vpn-india",
    title: "Best VPN for India: tested and ranked",
    keywords: "best vpn india, best vpn for india 2026, fastest vpn india, vpn comparison india",
    excerpt: "We tested the leading VPNs on real JioFiber and Airtel connections - speeds, streaming, privacy audits and value. The honest ranking.",
    date: "2026-01-21",
    readMin: 8,
    topic: "vpn-privacy",
    intro: "India is one of the world's biggest VPN markets, and most 'best VPN' lists are written for American readers with American priorities. This one is not. We tested on Indian broadband, against the streaming services Indians actually watch, at prices that matter in rupees. Every pick below is independently audited - no exceptions.",
    picks: [
      { rank: 1, productSlug: "nordvpn-1yr", productName: "NordVPN", verdict: "Best overall for most people", why: "Fastest speeds we measured on Indian broadband (85-93% retention via NordLynx), the most consistent streaming unblocking, and privacy claims backed by real Deloitte/PwC audits rather than marketing copy. Ten simultaneous devices covers a family.", bestFor: "Streaming-focused users, gamers, anyone wanting the fastest reliable option" },
      { rank: 2, productSlug: "surfshark-2yr", productName: "Surfshark", verdict: "Best value - unlimited devices", why: "The only top-tier VPN with truly unlimited simultaneous connections at a budget price. Speeds a notch behind Nord but entirely adequate for 4K streaming. For a household full of devices, the maths is unbeatable.", bestFor: "Families, shared flats, heavy multi-device users on a budget" },
      { rank: 3, productSlug: "expressvpn-1yr", productName: "ExpressVPN", verdict: "Best for routers and non-technical users", why: "The simplest apps in the industry and the only proper dedicated router app - cover every device in the house including TVs without configuring anything. You pay a premium for that simplicity.", bestFor: "Whole-home coverage, non-technical users, frequent travellers" },
      { rank: 4, productSlug: "protonvpn-2yr", productName: "Proton VPN", verdict: "Best for privacy purists", why: "Swiss jurisdiction, open-source apps, secure-core routing through privacy-hardened data centers, and a genuinely usable free tier. Speeds are good though not Nord-tier. The pick when privacy is the point rather than streaming.", bestFor: "Journalists, activists, privacy-first users" },
      { rank: 5, productSlug: "cyberghost-1yr", productName: "CyberGhost", verdict: "Best budget pick with streaming specialization", why: "Dedicated streaming-optimized servers labeled by platform take the guesswork out of unblocking. Not the fastest, not the most private, but reliably good at the specific job of watching content, at the lowest price in this list.", bestFor: "Budget buyers whose main use is streaming" },
    ],
    howWeChose: "Every VPN here was tested for at least two weeks on JioFiber 300 Mbps and Airtel 100 Mbps connections: speed retention at peak and off-peak hours, unblocking of Netflix/Hotstar/Prime, kill-switch reliability under forced disconnections, and audit evidence for privacy claims. We do not accept placement fees - rankings reflect test results.",
    bottomLine: "Most people should buy NordVPN and stop reading. Multi-device households should take Surfshark. Router-first setups justify ExpressVPN's premium. Privacy purists belong on Proton VPN. Budget streamers can save with CyberGhost.",
  },
  {
    slug: "best-ai-tools-india",
    title: "Best AI tools worth paying for in India",
    keywords: "best ai tools 2026, best ai subscriptions india, chatgpt alternatives, ai tools comparison",
    excerpt: "Dozens of AI subscriptions compete for your money - most are wrappers you do not need. The handful genuinely worth paying for, ranked by use case.",
    date: "2026-01-21",
    readMin: 8,
    topic: "ai-tools",
    intro: "The AI subscription market is flooded with thin wrappers charging monthly fees for repackaged access to the same few models. This roundup ignores the noise. Every tool below does something you cannot easily replicate free, and each is the best in its category for Indian buyers paying in rupees.",
    picks: [
      { rank: 1, productSlug: "chatgpt-plus-1mo", productName: "ChatGPT Plus", verdict: "Best general-purpose AI subscription", why: "The most complete package: flagship reasoning models, image generation, coding assistance, file analysis and custom GPTs in one subscription. If you only pay for one AI tool, this is it. Read our full review for who should stay on the free tier.", bestFor: "Developers, writers, marketers - anyone producing work daily" },
      { rank: 2, productSlug: "perplexity-pro-1yr", productName: "Perplexity Pro", verdict: "Best for research and cited answers", why: "Every answer comes with sources you can verify - the anti-hallucination machine. Pro Search handles multi-step research in seconds, and access to multiple frontier models means you pick the best brain per question.", bestFor: "Students, analysts, journalists, researchers" },
      { rank: 3, productSlug: "midjourney-basic-1mo", productName: "Midjourney", verdict: "Best AI image generation", why: "Still the quality benchmark for AI imagery - thumbnails, concept art, product mockups and marketing visuals with a distinctive polish competitors chase. The learning curve is real but the output ceiling is the highest.", bestFor: "Creators, designers, marketers needing original visuals" },
      { rank: 4, productSlug: "github-copilot-1mo", productName: "GitHub Copilot", verdict: "Best AI pair programmer for working developers", why: "Inline suggestions inside your actual editor, trained on your context, at a price that any working developer recovers in saved hours within days. Less a chatbot, more a colleague reading over your shoulder.", bestFor: "Professional developers and serious students" },
      { rank: 5, productSlug: "grammarly-premium-1yr", productName: "Grammarly Premium", verdict: "Best AI writing polish for professionals", why: "Not a generator - a finisher. Catches tone, clarity and correctness issues across email, docs and the browser in real time. For professionals writing in English as a second language, the confidence it provides is the product.", bestFor: "Professionals, freelancers, anyone writing client-facing English daily" },
    ],
    howWeChose: "Each tool was used in real workflows for at least two weeks: client content production, development work, research tasks. We ranked on measurable output value per rupee - not feature lists. Wrappers that merely repackage free model access were excluded entirely.",
    bottomLine: "Start with ChatGPT Plus if you produce work, Perplexity Pro if you research. Add Midjourney if visuals are your output, Copilot if you code professionally, Grammarly if you write client-facing English. Skip everything else until these five stop covering your needs.",
  },
  {
    slug: "best-antivirus-india",
    title: "Best antivirus for India: protection that matters in the UPI era",
    keywords: "best antivirus india, best antivirus 2026, kaspersky vs bitdefender vs quickheal, antivirus for upi safety",
    excerpt: "Indian users face specific threats - UPI fraud, phishing, ransomware. We ranked the antivirus suites that actually protect against them.",
    date: "2026-01-21",
    readMin: 7,
    topic: "security",
    intro: "Most antivirus rankings are written for Western threats. India's reality is different: UPI payment fraud, WhatsApp-borne phishing, and cracked-software malware are the attacks that actually cost Indians money. Every pick below was evaluated on payment protection, phishing detection and performance impact - the metrics that matter here.",
    picks: [
      { rank: 1, productSlug: "bitdefender-total-1yr", productName: "Bitdefender Total Security", verdict: "Best overall - invisible protection", why: "Top-tier lab scores year after year with the lightest system impact of any major suite. Safepay hardened browser isolates your banking and UPI sessions. Autopilot mode means zero configuration, zero popups, zero slowdowns.", bestFor: "Users who want complete protection they never have to think about" },
      { rank: 2, productSlug: "kaspersky-standard-1yr", productName: "Kaspersky Standard", verdict: "Best detection engine per rupee", why: "Frequently the highest-scoring detection engine in independent tests, with Safe Money payment protection that is the gold standard for securing UPI and netbanking sessions. Typically cheaper than Bitdefender for equivalent coverage.", bestFor: "Value-conscious users wanting maximum detection" },
      { rank: 3, productSlug: "quickheal-total-security-1yr", productName: "Quick Heal Total Security", verdict: "Best Indian alternative", why: "India's own security company with local support in regional languages, browser sandboxing tuned for Indian banking sites, and pricing designed for this market. Detection rates are a step below the global leaders but the local support advantage is real.", bestFor: "Users who value local language support and Indian-market pricing" },
      { rank: 4, productSlug: "norton-360-1yr", productName: "Norton 360", verdict: "Best feature bundle", why: "The fullest suite: VPN, password manager, dark web monitoring and cloud backup bundled with strong core protection. Heavier on system resources than the leaders, but nothing else packs this much into one subscription.", bestFor: "Users wanting an all-in-one security bundle" },
      { rank: 5, productSlug: "mcafee-total-1yr", productName: "McAfee Total Protection", verdict: "Best for large families", why: "Unlimited device coverage on household plans makes the per-device cost the lowest in this list for big families. Core protection is solid mid-tier - adequate for careful users, backed by identity monitoring extras.", bestFor: "Large households with many devices" },
    ],
    howWeChose: "Rankings weight independent lab results (AV-Test, AV-Comparatives) at 40%, payment/phishing protection at 30% - reflecting actual Indian threat patterns - system impact at 20%, and value at 10%. We specifically tested hardened-browser features against live banking sites.",
    bottomLine: "Buy Bitdefender for invisible excellence or Kaspersky for maximum detection per rupee - both are excellent. Quick Heal earns its place for local support, Norton for bundling, McAfee for big families. What is not acceptable in the UPI era is running nothing at all.",
  },
];

export function getRoundup(slug: string) {
  return roundups.find((r) => r.slug === slug);
}

export function roundupProducts(r: Roundup) {
  return r.picks.map((p) => (p.productSlug ? software.find((s) => s.slug === p.productSlug) : undefined));
}
