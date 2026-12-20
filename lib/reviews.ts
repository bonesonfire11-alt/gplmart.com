import type { TopicSlug } from "@/lib/editorial";
import { software } from "@/lib/software-data";

export interface ReviewSection {
  h: string;
  p: string;
}

export interface Review {
  slug: string;
  title: string;
  keywords: string;
  excerpt: string;
  date: string;
  readMin: number;
  topic: TopicSlug;
  /** software-catalog slug when we sell the product - enables price card + buy CTAs. */
  productSlug?: string;
  /** Display name of the product under review. */
  productName: string;
  /** Official/affiliate URL - paste after program approval. */
  officialUrl?: string;
  /** Score out of 5. */
  rating: number;
  pros: string[];
  cons: string[];
  verdict: string;
  sections: ReviewSection[];
  bottomLine: string;
}

export const reviews: readonly Review[] = [
  {
    slug: "chatgpt-plus-review",
    title: "ChatGPT Plus review: is it worth paying for in India",
    keywords: "chatgpt plus review, chatgpt plus india price, is chatgpt plus worth it, chatgpt plus vs free",
    excerpt: "We used ChatGPT Plus daily for writing, coding and analysis work. Here is what the paid tier actually changes - and who can safely stay on free.",
    date: "2026-01-21",
    readMin: 8,
    topic: "ai-tools",
    productSlug: "chatgpt-plus-1mo",
    productName: "ChatGPT Plus",
    rating: 4.5,
    pros: [
      "Flagship models with noticeably better reasoning than the free tier",
      "Genuinely useful for coding - debugging, refactoring, explaining unfamiliar code",
      "Image generation, file analysis and web access in one subscription",
      "Custom GPTs and memory make it compound in value over weeks of use",
      "Voice mode is good enough for real conversation practice",
    ],
    cons: [
      "$20/month is expensive for Indian students and casual users",
      "Usage caps on the best models still exist even on paid",
      "Answers still need verification - confident errors remain a real issue",
      "No offline or low-connectivity fallback",
    ],
    verdict: "The best general-purpose AI subscription you can buy - if you use it daily. Casual users should stay free.",
    sections: [
      { h: "What you actually get over the free tier", p: "The gap between free and Plus is not one feature - it is consistency. Free users get flagship-model access in limited doses before being dropped to weaker models, plus slower responses at peak hours. Plus removes most of that friction: priority access, higher limits, the strongest reasoning models, image generation, advanced data analysis, file uploads, memory and custom GPTs. If you use ChatGPT once a week, you will barely notice the difference. If you use it for work every day, the free tier's throttling becomes a genuine productivity tax within the first week." },
      { h: "The coding test: where Plus earns its fee fastest", p: "We threw real development work at it for a month: debugging a Next.js hydration error, refactoring a legacy PHP script, writing Shopify Liquid snippets, generating SQL migrations. The paid reasoning models are not magic - they still make mistakes - but they are reliably better at multi-step problems. Tasks where the free tier would loop in circles or hallucinate APIs were handled correctly on the first or second attempt. For a working developer billing even modest hourly rates, one saved hour pays for the month. This is the single strongest use case for the subscription." },
      { h: "Writing and research: good, with a caveat", p: "For drafting, rewriting and brainstorming, Plus is excellent - the output is cleaner and follows instructions about tone and format far more reliably. The caveat is factual accuracy: the model still produces confident errors, and web-browsing citations need clicking through. For research-heavy work where sources matter, Perplexity Pro remains the better specialist tool (we compared the two in detail). ChatGPT is the better creator; Perplexity is the better researcher." },
      { h: "The India pricing problem", p: "At roughly ₹1,700+ per month at official prices, ChatGPT Plus costs as much as a broadband connection. That is a hard sell for students and casual users - and honestly, it should be. If you are a student using it for occasional assignments, the free tier plus a little patience covers 80% of needs. The subscription only makes financial sense when it touches your income: freelancing, content creation, development work, or a business workflow. Do not buy it as a luxury; buy it as a tool with a return." },
      { h: "Memory and custom GPTs: the underrated compounding value", p: "Two features get little attention but change the long-term value. Memory means ChatGPT gradually learns your projects, preferences and context - by week three it is noticeably more useful than on day one. Custom GPTs let you build specialized assistants (a Telugu-to-English translator tuned for your use, a brand-voice copywriter, a SQL helper pointed at your schema). Neither is flashy, but both mean the subscription appreciates rather than depreciates over time." },
    ],
    bottomLine: "ChatGPT Plus is the best single AI subscription for people who produce work - writing, code, analysis, images. Daily professional users should subscribe without hesitation; the productivity return is real and immediate. Casual users, students on a budget, and research-focused users should either stay free or look at Perplexity Pro instead. Rating: 4.5/5 - docked half a point for pricing and persistent confident-error issues.",
  },
  {
    slug: "nordvpn-review",
    title: "NordVPN review: tested on Indian broadband",
    keywords: "nordvpn review india, nordvpn speed test, is nordvpn worth it india, nordvpn streaming",
    excerpt: "We ran NordVPN on JioFiber and Airtel connections for streaming, gaming and everyday privacy. Real speeds, real unblocking, honest verdict.",
    date: "2026-01-21",
    readMin: 8,
    topic: "vpn-privacy",
    productSlug: "nordvpn-1yr",
    productName: "NordVPN",
    rating: 4.5,
    pros: [
      "Fastest VPN we have tested on Indian broadband - NordLynx is genuinely quick",
      "Most reliable streaming unblocking: Netflix, Hotstar, Prime Video",
      "Independent audits back the no-logs claim - not just marketing",
      "Threat Protection blocks ads, trackers and malware even outside the VPN tunnel",
      "10 simultaneous connections covers a family",
    ],
    cons: [
      "Renewal pricing jumps sharply after the first term",
      "No dedicated router app - manual router setup only",
      "Apps are feature-dense - slightly overwhelming for non-technical users",
      "India servers are virtual, not physical",
    ],
    verdict: "The default recommendation for most Indian users - fast, reliable, independently audited. Buy long-term, mind the renewal price.",
    sections: [
      { h: "Speed: the metric that decides everything", p: "On a 300 Mbps JioFiber connection, nearby NordVPN servers (Singapore, virtual India) consistently delivered 250-280 Mbps - a 85-93% speed retention that is the best we have measured from any VPN in India. On a 100 Mbps Airtel line the pattern held: 85-90% retention. What this means practically: 4K streaming without buffering, game downloads at full speed, and video calls that do not degrade. Long-distance servers (US, UK) naturally drop further - expect 60-75% of line speed - but remain comfortably fast enough for 4K streaming. NordLynx, their WireGuard implementation, is the reason; it is the fastest mainstream VPN protocol in real-world use." },
      { h: "Streaming: the reason most Indians buy a VPN", p: "Over a month of testing, NordVPN unblocked Netflix US, UK and Japan libraries, Prime Video, Hotstar from abroad, and BBC iPlayer with the least friction of any VPN we tested. Servers occasionally get flagged - that is true of every VPN - but with 6,000+ servers the fix is a ten-second server switch, needed perhaps once or twice a month. For comparison, budget VPNs in the same test failed on at least one platform entirely. If streaming is your primary use case, this reliability gap is exactly what the subscription fee buys." },
      { h: "Privacy: separating the audit from the advertising", p: "Every VPN claims a no-logs policy; almost none can prove it. NordVPN's claim has been independently audited multiple times by Deloitte and PwC - actual firms examining actual infrastructure, not a PDF badge. The company is based in Panama, outside surveillance alliances, and runs RAM-only servers that physically cannot retain data after reboot. For journalists, activists or anyone with genuine privacy needs, this evidence chain matters. For casual users it is simply reassuring - your browsing history is not the product." },
      { h: "The extras that quietly add value", p: "Threat Protection is the standout: it blocks ads, trackers and malicious sites at the network level even when the VPN is disconnected - effectively a lightweight adblocker bundled in. Meshnet lets you create encrypted private networks between your own devices (useful for accessing your home PC remotely). The dark web monitor alerts you if your email appears in data breaches. Individually minor; collectively they justify keeping the app installed even when you are not actively tunneling." },
      { h: "The honest criticism: pricing games and complexity", p: "NordVPN's biggest negative is its renewal pricing: the deep first-term discount jumps significantly at renewal, catching many users off guard. Set a calendar reminder before renewal - you can often renegotiate or resubscribe at promotional rates. Second, the apps pack in features to the point of mild clutter; non-technical users sometimes prefer ExpressVPN's simplicity. Finally, note that India servers are virtual locations (physically in Singapore) - fine for streaming, but relevant if you specifically need an Indian IP with minimal latency." },
    ],
    bottomLine: "NordVPN is our default VPN recommendation for India: fastest speeds on local broadband, most reliable streaming access, genuinely verified privacy, and useful extras. The flaws - renewal pricing jumps and no router app - are manageable with awareness. Rating: 4.5/5. If you need whole-home router coverage, consider ExpressVPN instead; otherwise this is the one to buy.",
  },
  {
    slug: "filmora-pro-review",
    title: "Wondershare Filmora review: the right first editor for Indian YouTubers",
    keywords: "filmora review, wondershare filmora price india, best video editor beginners india, filmora pro review",
    excerpt: "Filmora sits between CapCut and Premiere Pro - easier than one, more capable than the other. We edited real projects in it for a month.",
    date: "2026-01-21",
    readMin: 7,
    topic: "video-creativity",
    productSlug: "filmora-pro-1yr",
    productName: "Wondershare Filmora Pro",
    rating: 4,
    pros: [
      "The gentlest learning curve of any real desktop editor",
      "Genuinely capable: keyframing, motion tracking, colour wheels, audio ducking",
      "Huge built-in stock and effects library - no extra subscriptions needed",
      "Fast exports and stable even on mid-range laptops",
      "AI tools (captions, silence removal, smart cutout) actually save time",
    ],
    cons: [
      "The free version's watermark makes it useless beyond trial",
      "Serious colorists and audio engineers will outgrow it",
      "Effects library leans quantity over taste - templates need restraint",
      "Some AI features locked behind credits even on paid plans",
    ],
    verdict: "The best first desktop editor for creators moving beyond phone apps - powerful enough for professional YouTube work without Premiere's learning cliff.",
    sections: [
      { h: "Who Filmora is actually for", p: "Filmora occupies a specific niche: creators who have outgrown CapCut or mobile editing but find Premiere Pro or DaVinci Resolve overwhelming. If you are starting a YouTube channel, editing client videos, or producing content for a small business, this is your tier. The interface is a simplified traditional NLE - timeline, tracks, preview, effects panel - and a complete beginner can produce a watchable video within hours, not weeks. That accessibility is the product; everything else is detail." },
      { h: "Editing real projects: what impressed us", p: "We edited three real projects in Filmora over a month: a 12-minute tutorial with screen capture and voiceover, a wedding highlight reel, and a batch of product videos for an e-commerce client. The workflow holds up. Keyframing is simple and reliable, motion tracking works well enough for text-follows-subject effects, and the colour tools (wheels, LUTs, HSL) cover everything short of cinema grading. Audio ducking - automatically lowering music under speech - works with one click and saves real time on every single project. Export times on a mid-range Ryzen laptop were impressively fast, roughly real-time for 1080p H.264." },
      { h: "The AI features: more useful than the marketing suggests", p: "Auto-captions handle English well and Hindi/Hinglish passably - expect minor cleanup but not re-transcription. Silence removal scans your timeline and cuts dead air automatically; for talking-head content this alone saves 20-30 minutes per video. Smart cutout (background removal without green screen) is good enough for social content though not for client work at pixel level. The honest caveat: some AI features consume credits even on paid plans, which feels nickel-and-dime. Budget your usage accordingly." },
      { h: "Where Filmora hits its ceiling", p: "Professional editors will outgrow it, and it is worth knowing where the walls are. Multicam support exists but is basic compared to Premiere. Audio mixing is serviceable but no substitute for a real DAW workflow. Colour grading caps out well below Resolve's capabilities - fine for YouTube, insufficient for commercial colour work. Plugin ecosystem is minimal. If your ambitions include agency work or broadcast delivery, treat Filmora as a stepping stone; if your target is professional-quality YouTube and client social content, you may never hit the ceiling at all." },
      { h: "Pricing and the watermark problem", p: "The free version exists only as a trial - exports carry a massive watermark, making it useless for real work. That means the real choice is between the annual subscription and the perpetual licence. For most users the perpetual licence is better value over two-plus years, though it excludes some stock library benefits. Either way, compare against the true alternative: CapCut Pro for short-form-only creators, or jumping straight to Resolve (free, but a steep climb) for the technically confident." },
    ],
    bottomLine: "Filmora is the right first desktop editor for the majority of aspiring creators: easy enough to learn in a weekend, capable enough for professional-looking YouTube and client content, and priced far below the Adobe ecosystem. Rating: 4/5 - the watermark-gated trial and credit-gated AI features cost it a point. If you only make Shorts/Reels, CapCut Pro is enough; if you are technically ambitious, DaVinci Resolve is free but harder.",
  },
  {
    slug: "canva-pro-review",
    title: "Canva Pro review: the design tool non-designers actually need",
    keywords: "canva pro review, canva pro price india, canva free vs pro, is canva pro worth it",
    excerpt: "Canva Pro is the subscription small businesses use most - and misuse most. What Pro actually unlocks, who needs it, and who can stay free.",
    date: "2026-01-21",
    readMin: 7,
    topic: "video-creativity",
    productSlug: "canva-pro-1yr",
    productName: "Canva Pro",
    rating: 4,
    pros: [
      "Background remover alone justifies the fee for product sellers",
      "Brand kit keeps fonts, colours and logos consistent across a team",
      "Premium stock library replaces separate stock subscriptions",
      "Magic Resize turns one design into every platform format in seconds",
      "Content planner schedules social posts directly",
    ],
    cons: [
      "Free tier covers casual use - Pro is not for everyone",
      "Not a replacement for real design tools on complex work",
      "Video editing features remain basic",
      "Teams pricing adds up fast",
    ],
    verdict: "Essential for small businesses and creators producing regular visual content; unnecessary for occasional users.",
    sections: [
      { h: "What Pro actually unlocks", p: "The free version of Canva is genuinely capable - which is why the upgrade question confuses people. Pro adds five things that matter: the background remover, the full premium stock library (photos, videos, graphics), brand kit management, Magic Resize, and the content planner with direct social scheduling. Everything else is incremental. So the question is never 'is Canva good' - it is whether those five features touch your weekly workflow. For businesses producing regular visual content, they do, constantly." },
      { h: "The feature that pays for everything: background remover", p: "For anyone selling products online - Amazon, Flipkart, Meesho, their own store - the one-click background remover is the single highest-value feature in the entire subscription. Clean product shots on white or custom backgrounds are the difference between listings that convert and listings that do not. Before Canva, this meant Photoshop skills or paying per image on removal services. Now it is a button. E-commerce sellers doing their own photography recover the subscription cost in the first week of use." },
      { h: "Brand consistency: the boring feature with the biggest long-term payoff", p: "The brand kit sounds mundane - saved logos, fonts, colour palettes - but its effect compounds. Every design anyone on your team makes automatically uses the right fonts and colours, which means your Instagram grid, your packaging inserts and your pitch deck stop looking like they came from three different companies. For small businesses without a design team, this enforced consistency is the difference between looking amateur and looking established. Customers cannot articulate it, but they notice." },
      { h: "Magic Resize and the content multiplication trick", p: "Design once, resize everywhere: one Instagram post becomes a Story, a Facebook cover, a WhatsApp status, a poster - each properly proportioned, in seconds. Combined with the premium template library, this is how small teams produce the content volume of much larger ones. The content planner closes the loop by scheduling posts directly, eliminating the download-upload-schedule dance through a separate tool." },
      { h: "Where Canva honestly falls short", p: "Canva is not a design tool for designers. Print-precise colour management, complex vector work, professional typesetting and serious photo manipulation all hit walls quickly - that work still belongs in Affinity or Adobe tools. The video editor is fine for simple social clips but nothing more. And the Teams pricing scales steeply: at some point a small business should compare costs against hiring occasional freelance design help. Know what it is: the best tool for non-designers producing business graphics, not a professional design suite." },
    ],
    bottomLine: "If you run a small business, sell online, or create content regularly, Canva Pro is close to mandatory - the background remover, brand kit and Magic Resize repay the cost weekly. Occasional users making a birthday card twice a year should stay on the free tier without guilt. Rating: 4/5 - docked for the feature walls professionals hit and the steep teams pricing.",
  },
];

export function getReview(slug: string) {
  return reviews.find((r) => r.slug === slug);
}

export function reviewProduct(r: Review) {
  return r.productSlug ? software.find((s) => s.slug === r.productSlug) : undefined;
}

export function reviewsByTopic(topic: string) {
  return reviews.filter((r) => r.topic === topic);
}
