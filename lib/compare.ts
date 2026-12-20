import { software } from "@/lib/software-data";
import type { TopicSlug } from "@/lib/editorial";

export interface CompareRow {
  label: string;
  a: string;
  b: string;
  winner?: "a" | "b" | "tie";
}

export interface CompareSection {
  h: string;
  p: string;
}

export interface Comparison {
  slug: string;
  topic: TopicSlug;
  title: string;
  keywords: string;
  excerpt: string;
  date: string;
  readMin: number;
  /** software-catalog slugs for the two sides. */
  a: string;
  b: string;
  aOfficialPrice: string;
  bOfficialPrice: string;
  quickVerdict: string;
  bestFor: { a: string; b: string };
  rows: CompareRow[];
  sections: CompareSection[];
  bottomLine: string;
}

export const comparisons: readonly Comparison[] = [
  {
    slug: "nordvpn-vs-surfshark",
    topic: "vpn-privacy",
    title: "NordVPN vs Surfshark in India: honest comparison",
    keywords: "nordvpn vs surfshark india, best vpn india, nordvpn price india, surfshark price inr",
    excerpt: "Both are excellent - but they suit different buyers. Real speeds on Indian broadband, streaming unblocking, and what the price difference actually buys you.",
    date: "2026-01-20",
    readMin: 7,
    a: "nordvpn-1yr",
    b: "surfshark-2yr",
    aOfficialPrice: "~$3/mo on 2-year official plans",
    bOfficialPrice: "~$2/mo on 2-year official plans",
    quickVerdict: "NordVPN for raw speed and streaming reliability. Surfshark if you need unlimited simultaneous devices on a budget.",
    bestFor: {
      a: "4K streaming, gaming, heavy torrenting, users who want the fastest WireGuard implementation",
      b: "Families or shared flats - one subscription covers every device in the house",
    },
    rows: [
      { label: "Speed on Indian broadband (JioFiber/Airtel 100-300 Mbps)", a: "Typically 85-95% of line speed on nearby servers", b: "Typically 75-85% - very good but a notch below", winner: "a" },
      { label: "Simultaneous devices", a: "10 devices", b: "Unlimited devices", winner: "b" },
      { label: "Streaming unblocking (Netflix, Hotstar, Prime)", a: "Most consistent - rarely blocked", b: "Works well, occasional server switching needed", winner: "a" },
      { label: "Server network", a: "6,000+ servers, 111 countries incl. India virtual", b: "3,200+ servers, 100 countries incl. India virtual", winner: "a" },
      { label: "Kill switch & leak protection", a: "Yes, system-level + app-level", b: "Yes, system-level", winner: "tie" },
      { label: "Audited no-logs policy", a: "Yes - multiple independent audits (Deloitte, PwC)", b: "Yes - independent audit (Deloitte)", winner: "tie" },
      { label: "Extras", a: "Threat Protection, Meshnet, dark web monitor", b: "CleanWeb, Rotating IP, antivirus add-on", winner: "tie" },
      { label: "Router support", a: "Yes - manual setup + pre-flashed routers", b: "Yes - manual setup", winner: "tie" },
    ],
    sections: [
      { h: "Speed matters more than features in India", p: "Most Indian buyers use a VPN for streaming (Netflix US, Hotstar abroad) or for privacy on public Wi-Fi. In both cases the bottleneck is throughput. NordVPN's NordLynx protocol consistently lands closer to your line speed on JioFiber and Airtel connections in our use - the difference is small but visible when streaming 4K, where buffer events disappear on Nord and occasionally appear on Surfshark during peak evening hours." },
      { h: "The unlimited-devices question", p: "Surfshark's unlimited simultaneous connections are its killer feature. Ten devices on Nord sounds like plenty until you count: two phones, two laptops, a TV stick, a tablet, parents' devices. A family of four crosses ten fast. If you are buying for a household rather than yourself alone, Surfshark's maths wins even if its peak speed is a notch lower." },
      { h: "Streaming reliability is where Nord justifies its price", p: "Both unblock the major platforms, but NordVPN's larger server pool means streaming services play whack-a-mole against a bigger target. When a Surfshark server gets flagged you usually need one or two manual server switches per week; with Nord it is closer to once a month. Not a dealbreaker either way - but if your main use is Netflix US in 4K, that consistency is what the extra money buys." },
      { h: "What about price?", p: "Both run constant discounts, and both cost far less through reseller channels than official list prices. Compare the per-month cost over the full subscription length, not the headline monthly figure - first-term discounts on both sides jump significantly at renewal." },
    ],
    bottomLine: "For a single user or couple focused on streaming quality, NordVPN is the better buy. For a household full of devices, Surfshark's unlimited connections make it the smarter money. Neither is a wrong choice - both carry 30-day money-back guarantees if you buy direct.",
  },
  {
    slug: "filmora-vs-capcut",
    topic: "video-creativity",
    title: "Filmora vs CapCut Pro for YouTube creators in India",
    keywords: "filmora vs capcut, best video editing software india, filmora price india, capcut pro price",
    excerpt: "The two editors Indian creators actually use, compared honestly - features, watermark rules, export quality, and which one suits your channel.",
    date: "2026-01-20",
    readMin: 6,
    a: "filmora-pro-1yr",
    b: "capcut-pro-1yr",
    aOfficialPrice: "~$50-80/yr official",
    bOfficialPrice: "~$75/yr official",
    quickVerdict: "CapCut for fast short-form content (Reels/Shorts). Filmora for longer YouTube videos where you need real timeline control.",
    bestFor: {
      a: "YouTubers editing 8-20 minute videos, tutorials, wedding/event editors, desktop-first workflow",
      b: "Reels/Shorts creators, mobile-first editing, trend-driven content with templates and auto-captions",
    },
    rows: [
      { label: "Primary platform", a: "Desktop (Windows/Mac) - mobile companion app", b: "Mobile-first, capable desktop version", winner: "tie" },
      { label: "Learning curve", a: "Gentle - traditional timeline, hours to proficiency", b: "Very gentle for short-form, templates do the heavy lifting", winner: "b" },
      { label: "Auto captions & subtitles", a: "Yes - good accuracy for English, improving for Hindi", b: "Yes - best-in-class, fast and accurate, Hindi support strong", winner: "b" },
      { label: "Long-form timeline editing", a: "Strong - multicam, keyframing, proper audio mixing", b: "Workable but not its strength", winner: "a" },
      { label: "Templates & effects library", a: "Large stock/effects library built in", b: "Huge trend-driven library, updated constantly", winner: "b" },
      { label: "Export quality", a: "Up to 4K, fine bitrate control", b: "Up to 4K, good quality", winner: "tie" },
      { label: "Watermark on free tier", a: "Yes - big watermark", b: "No watermark on many features (why it exploded)", winner: "b" },
    ],
    sections: [
      { h: "They are not really competitors - they are different tools", p: "CapCut won India because it removed friction: free, no watermark on basics, auto-captions that actually understand Hinglish, and templates that turn a phone clip into a trend-format Reel in minutes. Filmora is a traditional desktop NLE - closer to a simplified Premiere - built for assembling 10-minute videos with B-roll, audio mixing and colour correction. Most serious creators end up using both: CapCut for Shorts, a desktop editor for long-form." },
      { h: "Where CapCut genuinely struggles", p: "Anything over 3-4 minutes exposes CapCut's limits: weak audio tools, limited track control, and a project structure that gets messy fast. Wedding videographers, tutorial makers and anyone doing client work will hit the ceiling within weeks. That is the point at which a desktop editor stops being optional." },
      { h: "Where Filmora earns its licence fee", p: "Filmora's value is the middle ground: much easier than Premiere Pro, much more capable than CapCut on desktop. Keyframing, motion tracking, proper colour wheels and a stock library mean you do not need plugins or subscriptions to finish a professional-looking video. For a YouTube channel monetising long-form content, it pays for itself quickly." },
    ],
    bottomLine: "If your content is 60-second vertical video, CapCut Pro and you are done. If you make or plan to make real YouTube videos, start with Filmora - and keep CapCut on your phone for Shorts anyway.",
  },
  {
    slug: "chatgpt-plus-vs-perplexity-pro",
    topic: "ai-tools",
    title: "ChatGPT Plus vs Perplexity Pro: which AI subscription is worth it in India",
    keywords: "chatgpt plus vs perplexity pro, best ai subscription india, chatgpt plus price india",
    excerpt: "Both cost roughly the same per month - but they do different jobs. Which one deserves your money depends on whether you create or research.",
    date: "2026-01-20",
    readMin: 6,
    a: "chatgpt-plus-1mo",
    b: "perplexity-pro-1yr",
    aOfficialPrice: "$20/mo official",
    bOfficialPrice: "$20/mo or $200/yr official",
    quickVerdict: "ChatGPT Plus if you create content, code or need a general assistant. Perplexity Pro if your work is research, fact-finding and cited answers.",
    bestFor: {
      a: "Writers, coders, marketers, students - anyone generating content, code or analysis daily",
      b: "Researchers, analysts, journalists, students writing papers - anyone who needs sourced, current answers",
    },
    rows: [
      { label: "Core strength", a: "Generation - writing, coding, analysis, images", b: "Answer engine - search with citations, always current", winner: "tie" },
      { label: "Model access", a: "OpenAI's latest flagship models", b: "Multiple models (GPT, Claude, Gemini + own) - pick per query", winner: "tie" },
      { label: "Web access & citations", a: "Yes, but citations are secondary", b: "Built around cited sources - every answer referenced", winner: "b" },
      { label: "Coding assistance", a: "Strong - best-in-class reasoning and debugging", b: "Adequate, not the focus", winner: "a" },
      { label: "Long document analysis", a: "Yes - upload PDFs, sheets, long context", b: "Yes - file upload supported", winner: "tie" },
      { label: "Image generation", a: "Yes - built in", b: "Limited - not the focus", winner: "a" },
      { label: "Deep research reports", a: "Yes - Deep Research feature", b: "Yes - Pro Search and research modes", winner: "tie" },
    ],
    sections: [
      { h: "The mental model that decides it", p: "ChatGPT is a colleague you brief: you describe what you want and it produces work - drafts, code, analyses, images. Perplexity is a research librarian: you ask a question and it returns a current, cited answer in seconds. If your day is mostly producing things, ChatGPT. If your day is mostly finding things out, Perplexity." },
      { h: "Why students and analysts lean Perplexity", p: "Indian students writing assignments and analysts preparing briefs need sources they can cite - ChatGPT's answers are fluent but you cannot footnote them. Perplexity's every-answer-cited design means you can verify claims in one click, and its Pro Search handles multi-step research questions that take minutes manually." },
      { h: "Why creators and developers lean ChatGPT", p: "The reverse is true for production work. Drafting scripts, debugging code, iterating on marketing copy, generating images for thumbnails - these are creation tasks where citations do not matter and raw capability does. ChatGPT's flagship models and toolchain remain the default choice for a reason." },
    ],
    bottomLine: "If you can only pick one and you are a general user, ChatGPT Plus covers more ground. If your work is research-heavy - journalism, academia, market analysis - Perplexity Pro will save you more time per rupee. Power users commonly carry both.",
  },
  {
    slug: "microsoft-365-vs-office-2024",
    topic: "office-productivity",
    title: "Microsoft 365 vs Office 2024: subscription or one-time, which is smarter in India",
    keywords: "microsoft 365 vs office 2024, office 2024 price india, microsoft 365 price india, office ltsc vs 365",
    excerpt: "Pay every year or pay once? The honest maths for Indian buyers - features, updates, OneDrive storage, and which licence actually suits you.",
    date: "2026-01-20",
    readMin: 5,
    a: "ms-office-365-1yr",
    b: "office-2024-ltsc",
    aOfficialPrice: "₹4,899-6,199/yr official India pricing",
    bOfficialPrice: "₹18,000+ one-time for comparable editions",
    quickVerdict: "Microsoft 365 if you use OneDrive, multiple devices, or want always-current features. Office 2024 if you want to pay once and never think about it again.",
    bestFor: {
      a: "Multi-device users, heavy OneDrive users, anyone who wants continuous updates",
      b: "Single-PC users, offline-first users, buyers who hate subscriptions",
    },
    rows: [
      { label: "Payment model", a: "Subscription - renews yearly", b: "One-time purchase, perpetual licence", winner: "b" },
      { label: "Devices covered", a: "Multiple devices per user (PC, Mac, mobile)", b: "One PC per licence", winner: "a" },
      { label: "OneDrive cloud storage", a: "1 TB included", b: "Not included", winner: "a" },
      { label: "Feature updates", a: "Continuous - new features as they ship", b: "Frozen at purchase - security updates only", winner: "a" },
      { label: "5-year cost (single PC user)", a: "5 annual payments", b: "One payment", winner: "b" },
      { label: "Works fully offline", a: "Mostly yes, but designed for cloud", b: "Yes - fully", winner: "b" },
      { label: "Core apps", a: "Word, Excel, PowerPoint, Outlook + extras", b: "Word, Excel, PowerPoint, Outlook", winner: "tie" },
    ],
    sections: [
      { h: "The five-year maths", p: "The subscription question is really a maths question. A Microsoft 365 subscription renewed for five years costs meaningfully more in total than a one-time Office 2024 licence - but it buys three things the perpetual licence never includes: 1TB of OneDrive storage, multi-device use, and continuous feature updates. If you use two of those three, the subscription wins. If you use none, you are paying rent on software you could own." },
      { h: "Who should never buy the subscription", p: "If your use is Word and Excel on one desktop in a shop or office, with files stored locally, Microsoft 365 is money leaking every year for features you do not touch. Office 2024 LTSC exists precisely for you: pay once, use it for a decade, security patches included. Small businesses with fixed workflows are the classic LTSC buyer for good reason." },
      { h: "Who should never buy the perpetual licence", p: "If you work across a laptop and a phone, share files through OneDrive, or collaborate in real-time, the perpetual licence will frustrate you within weeks - no meaningful cloud storage, one device, features frozen in time. Students and mobile professionals are subscription-shaped users almost without exception." },
    ],
    bottomLine: "One PC, offline work, hate subscriptions: Office 2024. Multiple devices, cloud files, want the latest features: Microsoft 365. The worst choice is paying for 365 while using it like a perpetual licence - which describes most subscribers.",
  },
  {
    slug: "windows-11-pro-vs-home",
    topic: "office-productivity",
    title: "Windows 11 Pro vs Home: do you actually need Pro in India",
    keywords: "windows 11 pro vs home, windows 11 pro price india, do i need windows 11 pro",
    excerpt: "Pro costs more - but for most home users the extra features go unused. Who genuinely needs Pro and who should save the money.",
    date: "2026-01-20",
    readMin: 4,
    a: "windows-11-pro-key",
    b: "windows-11-home-key",
    aOfficialPrice: "₹14,000+ official India retail",
    bOfficialPrice: "₹10,000+ official India retail",
    quickVerdict: "Home for personal use and gaming. Pro only if you need BitLocker, Remote Desktop hosting, or joining a work domain.",
    bestFor: {
      a: "Business users, freelancers handling client data, office machines, anyone needing encryption or remote access",
      b: "Home users, students, gamers - the large majority of buyers",
    },
    rows: [
      { label: "Gaming performance", a: "Identical", b: "Identical", winner: "tie" },
      { label: "BitLocker device encryption", a: "Yes", b: "No (limited device encryption only)", winner: "a" },
      { label: "Remote Desktop (host)", a: "Yes - others can connect to your PC", b: "No - client only", winner: "a" },
      { label: "Domain join / Entra ID", a: "Yes - for office networks", b: "No", winner: "a" },
      { label: "Hyper-V virtual machines", a: "Yes", b: "No", winner: "a" },
      { label: "Windows Update control", a: "Defer and control updates", b: "Limited control", winner: "a" },
      { label: "Everyday use - browsing, Office, media", a: "Identical", b: "Identical", winner: "tie" },
    ],
    sections: [
      { h: "The features that actually matter", p: "Strip away the spec sheet and Pro adds four things a normal user can feel: BitLocker encryption (if your laptop is stolen, your data is safe), Remote Desktop hosting (connect to your PC from anywhere), domain joining (office networks), and Hyper-V (running virtual machines). If none of those four sentences describes your life, Home is the correct purchase and the price difference is pure waste." },
      { h: "The freelancer exception", p: "If you freelance and handle client files, BitLocker alone justifies Pro. A stolen laptop with unencrypted client data is a business-ending event; with BitLocker it is just an insurance claim. For anyone whose laptop leaves the house with other people's data on it, Pro is not an upgrade - it is basic hygiene." },
    ],
    bottomLine: "Gamers, students and home users: buy Home and pocket the difference. Freelancers, business machines and remote workers: Pro, without hesitation - you are buying BitLocker and Remote Desktop, and they are worth it.",
  },
  {
    slug: "kaspersky-vs-bitdefender",
    topic: "security",
    title: "Kaspersky vs Bitdefender in India: which antivirus actually deserves your money",
    keywords: "kaspersky vs bitdefender, best antivirus india, kaspersky price india, bitdefender total security price",
    excerpt: "The two strongest antivirus engines on independent tests, compared on protection, system impact, and what matters for Indian users.",
    date: "2026-01-20",
    readMin: 5,
    a: "bitdefender-total-1yr",
    b: "kaspersky-premium-1yr",
    aOfficialPrice: "₹2,500-4,000/yr official",
    bOfficialPrice: "₹1,500-2,500/yr official",
    quickVerdict: "Bitdefender for the lightest, most automated protection. Kaspersky for the strongest detection engine at a lower price.",
    bestFor: {
      a: "Users who want zero-config security that never slows the PC down",
      b: "Users who want maximum detection rates and granular control at the best price",
    },
    rows: [
      { label: "Independent lab scores (AV-Test/AV-Comparatives)", a: "Consistently top-tier, years of perfect/near-perfect scores", b: "Consistently top-tier - often the highest detection engine", winner: "tie" },
      { label: "System performance impact", a: "Lightest of the major suites - barely noticeable", b: "Light, marginally heavier than Bitdefender", winner: "a" },
      { label: "Ransomware protection", a: "Yes - dedicated anti-ransomware layer", b: "Yes - System Watcher rollback", winner: "tie" },
      { label: "Banking/payment protection", a: "Safepay hardened browser", b: "Safe Money hardened browser", winner: "tie" },
      { label: "VPN included", a: "Yes - limited daily data", b: "Yes - limited daily data", winner: "tie" },
      { label: "Price sensitivity", a: "Pricier tier", b: "Typically cheaper for equivalent coverage", winner: "b" },
    ],
    sections: [
      { h: "Detection is a tie - decide on everything else", p: "Both engines sit at the top of independent lab results year after year; choosing between them on detection alone is splitting hairs. The real differences are weight and price. Bitdefender's autopilot mode is the closest thing to invisible security that exists - it almost never asks questions and almost never slows anything down. Kaspersky gives you more control and typically costs less for the same device count." },
      { h: "The Indian context: UPI fraud makes payment protection the key feature", p: "For Indian users the most valuable feature in both suites is the hardened banking browser - Safepay and Safe Money isolate your UPI/netbanking sessions from keyloggers and screen scrapers. With payment fraud being the most common cybercrime loss Indians actually suffer, this feature matters more here than almost anywhere else. Both implement it well." },
    ],
    bottomLine: "Want it silent and invisible: Bitdefender. Want maximum control per rupee: Kaspersky. Either is a defensible, top-tier choice - the mistake is running Windows Defender alone while doing UPI transactions daily.",
  },
  {
    slug: "expressvpn-vs-nordvpn",
    topic: "vpn-privacy",
    title: "ExpressVPN vs NordVPN: is the premium price ever worth it",
    keywords: "expressvpn vs nordvpn, expressvpn price india, premium vpn comparison",
    excerpt: "ExpressVPN costs noticeably more than NordVPN. We compare what the premium actually buys - and who should save the difference.",
    date: "2026-01-20",
    readMin: 5,
    a: "nordvpn-1yr",
    b: "expressvpn-1yr",
    aOfficialPrice: "~$3-5/mo official",
    bOfficialPrice: "~$5-8/mo official",
    quickVerdict: "NordVPN wins on value and features. ExpressVPN wins on simplicity and router support - worth it only for specific users.",
    bestFor: {
      a: "Most buyers - faster, cheaper, more features per rupee",
      b: "Router-first households, users who value extreme simplicity, frequent travellers to restrictive countries",
    },
    rows: [
      { label: "Speed", a: "NordLynx - typically fastest in class", b: "Lightway - fast, slightly behind Nord in most tests", winner: "a" },
      { label: "Price", a: "Significantly cheaper on long plans", b: "Premium pricing even on long plans", winner: "a" },
      { label: "Simultaneous devices", a: "10", b: "8", winner: "a" },
      { label: "Router app", a: "Manual setup", b: "Dedicated router app - best in industry", winner: "b" },
      { label: "Ease of use", a: "Feature-rich, slightly busier apps", b: "The simplest apps in the VPN market", winner: "b" },
      { label: "Streaming unblocking", a: "Excellent", b: "Excellent", winner: "tie" },
      { label: "Extras", a: "Threat protection, Meshnet, dark web monitor", b: "Fewer extras - focused product", winner: "a" },
    ],
    sections: [
      { h: "ExpressVPN's actual moat is the router app", p: "The one thing ExpressVPN does meaningfully better is its dedicated router firmware/app - install it on a compatible router and every device in the house is covered, including TVs and consoles that cannot run VPN apps. For a household wanting whole-home coverage without configuring each device, this is genuinely valuable and nobody else does it as smoothly." },
      { h: "For everyone else, the maths favours Nord", p: "Outside the router scenario, NordVPN matches or beats ExpressVPN on speed, price, device count and features. The remaining ExpressVPN advantage is interface simplicity - a real benefit for non-technical users, but a thin justification for the price gap. If you are confident enough to tap a server list, Nord is the rational buy." },
    ],
    bottomLine: "Buy ExpressVPN if you are protecting a whole home through the router or buying for someone non-technical. Everyone else should take NordVPN's speed and price and not look back.",
  },
  {
    slug: "spotify-vs-youtube-music",
    topic: "streaming-entertainment",
    title: "Spotify vs YouTube Music Premium in India: the real differences",
    keywords: "spotify vs youtube music india, best music streaming india, spotify premium price india",
    excerpt: "Both cost about the same in India - but the catalogs, recommendations and extras differ more than you think. An honest comparison for Indian listeners.",
    date: "2026-01-20",
    readMin: 5,
    a: "spotify-premium-1mo",
    b: "youtube-premium-1mo",
    aOfficialPrice: "₹119/mo official India",
    bOfficialPrice: "₹129-149/mo official India (includes YouTube ad-free)",
    quickVerdict: "YouTube Premium if you watch YouTube - it bundles ad-free video. Spotify if music discovery and playlists are your priority.",
    bestFor: {
      a: "Serious music listeners - discovery, playlists, podcasts, best algorithm",
      b: "YouTube watchers - ad-free YouTube + music in one subscription, biggest regional catalog",
    },
    rows: [
      { label: "Music catalog", a: "100M+ tracks, excellent curation", b: "100M+ incl. rare regional uploads, live versions, remixes", winner: "b" },
      { label: "Discovery algorithm", a: "Best in industry - Discover Weekly is genuinely good", b: "Good, not as sharp", winner: "a" },
      { label: "Regional Indian music", a: "Strong catalog", b: "Stronger - includes unofficial uploads and older rare tracks", winner: "b" },
      { label: "Ad-free YouTube included", a: "No", b: "Yes - the killer feature", winner: "b" },
      { label: "Podcasts", a: "Excellent - many exclusives", b: "Available, weaker experience", winner: "a" },
      { label: "Audio quality", a: "Up to 320kbps", b: "Up to 256kbps", winner: "a" },
      { label: "Price in India", a: "Slightly cheaper", b: "Slightly pricier but includes YouTube", winner: "tie" },
    ],
    sections: [
      { h: "The decision is usually about YouTube, not music", p: "YouTube Music's decisive advantage has nothing to do with music: the Premium subscription removes ads from all of YouTube. Given how much video the average Indian user watches, this is arguably the highest-value subscription in the entire streaming market. If you watch YouTube daily and listen to music, YouTube Premium is two subscriptions for barely more than the price of one." },
      { h: "When Spotify is still the right answer", p: "If music is the point - not a background activity but the thing itself - Spotify's discovery remains unmatched. Discover Weekly and the playlist ecosystem surface music you will genuinely love, the podcast integration is far better, and audio quality is a notch higher. Serious listeners and playlist people should stay with Spotify and accept YouTube ads or use it free." },
      { h: "The regional catalog secret", p: "YouTube Music quietly has the deepest Indian regional catalog of any service because it includes everything uploaded to YouTube: rare old film songs, live versions, covers and regional tracks that never made it to licensed platforms. For listeners of older Hindi, Tamil, Telugu or Punjabi music, this is sometimes the deciding factor on its own." },
    ],
    bottomLine: "Watch YouTube daily? YouTube Premium is the obvious buy - music is effectively free on top. Pure music lover who lives in playlists and discovery? Spotify. Many Indian households end up with YouTube Premium for the family and Spotify for the one serious listener.",
  },
];

export function getComparison(slug: string) {
  return comparisons.find((c) => c.slug === slug);
}

export function comparisonProducts(c: Comparison) {
  const a = software.find((s) => s.slug === c.a);
  const b = software.find((s) => s.slug === c.b);
  return { a, b };
}
