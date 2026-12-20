import {
  ArrowRight,
  BookOpen,
  ClipboardCopy,
  Code2,
  CreditCard,
  Download,
  Eye,
  KeyRound,
  MessageCircle,
  Sparkles,
  Store,
} from "lucide-react";
import { InfoPage, infoMetadata } from "@/components/ui/info-page";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { freeExampleIds } from "@/lib/playground/examples";

export const metadata = infoMetadata(
  "How it works",
  "Step-by-step: browse the store, add products to your cart, pay once and get instant downloads or license keys.",
  "/how-it-works",
);

const steps = [
  {
    icon: Eye,
    title: "Preview in the sandbox",
    text: `Every Liquid component renders live in the playground before you buy. Tweak colours, text and settings, watch the storefront output change, and inspect the code structure. ${freeExampleIds.size} examples are fully open - copy them free.`,
  },
  {
    icon: CreditCard,
    title: "Fill your cart & pay once",
    text: "Add any software licenses and digital products to your cart, then check out with a single secure payment in INR - UPI, cards, netbanking. No account, no subscription, card details never touch our servers.",
  },
  {
    icon: MessageCircle,
    title: "Instant digital delivery",
    text: "Digital products unlock the moment payment confirms - an account is created automatically and downloads appear in your downloads area (credentials arrive by email).",
  },
  {
    icon: KeyRound,
    title: "License keys on WhatsApp",
    text: "Software licenses are delivered to your WhatsApp number and email, usually within minutes of payment. Keep your order reference for support.",
  },
];

const inside = [
  {
    icon: Code2,
    tag: "Bundle",
    title: "Shopify Liquid bundle",
    text: "The complete Liquid library as one zip - 200+ snippets & sections, curated packs and install guides. Unlocked instantly after purchase.",
  },
  {
    icon: Download,
    tag: "Agent skills",
    title: "AI skill packs & ebooks",
    text: "17 installable AI-agent skill packs for ecommerce workflows, plus in-depth PDF ebooks with resell rights - instant downloads from your dashboard.",
  },
  {
    icon: KeyRound,
    tag: "Licenses",
    title: "Software licenses",
    text: "Filmora, Canva, Office, Windows, VPNs and AI tools at reseller prices - pay per product, keys delivered to WhatsApp and email right after payment.",
  },
  {
    icon: Sparkles,
    tag: "Prompts",
    title: "AI prompts",
    text: "Copy-paste AI prompt packs for listings, ads, email and support - free for everyone, plus the prompt builder tool.",
  },
];

const install = [
  {
    icon: BookOpen,
    title: "Back up first",
    text: "Online Store > Themes > Actions > Duplicate - thirty seconds that means you can always roll back.",
  },
  {
    icon: ClipboardCopy,
    title: "Paste the code",
    text: "Create the snippet or section file and paste the complete source - markup, styles and script ship inside one file, nothing else to install. Every resource ships with numbered install notes.",
  },
  {
    icon: Store,
    title: "Render & customise",
    text: "Call the snippet from your template, then tune the settings to match your brand - colours, text, thresholds.",
  },
  {
    icon: Download,
    title: "Test before publish",
    text: "Preview on mobile and desktop first. The install notes call out what to check for each component.",
  },
];

export default function HowItWorksPage() {
  return (
    <InfoPage
      title="How it works"
      description="From sandbox to storefront in minutes - here's the exact flow, no surprises."
    >
      <h2>Four steps to access</h2>
      <div className="not-prose mt-6 grid gap-4 sm:grid-cols-2">
        {steps.map(({ icon: Icon, title, text }, i) => (
          <div key={title} className="relative rounded-2xl border border-line bg-ink-900/60 p-5">
            <span aria-hidden className="absolute right-5 top-5 font-display text-3xl font-semibold text-fg/10">
              {i + 1}
            </span>
            <Icon aria-hidden className="size-5 text-accent" />
            <h3 className="mt-3 font-display text-base font-semibold">{title}</h3>
            <p className="mt-1.5 text-sm text-muted">{text}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12">What&apos;s inside the library</h2>
      <div className="not-prose mt-6 grid gap-4 sm:grid-cols-2">
        {inside.map(({ icon: Icon, tag, title, text }) => (
          <div key={title} className="rounded-2xl border border-line bg-ink-900/60 p-5">
            <div className="flex items-center justify-between">
              <Icon aria-hidden className="size-5 text-mint" />
              <Badge>{tag}</Badge>
            </div>
            <h3 className="mt-3 font-display text-base font-semibold">{title}</h3>
            <p className="mt-1.5 text-sm text-muted">{text}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12">Installing a snippet on your store</h2>
      <p className="mt-2 text-sm text-muted">
        You install components the same way every Shopify developer does - no apps, no external scripts, just
        theme code.
      </p>
      <div className="not-prose mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {install.map(({ icon: Icon, title, text }, i) => (
          <div key={title} className="relative rounded-2xl border border-line bg-ink-900/60 p-5">
            <span aria-hidden className="absolute right-4 top-4 font-display text-2xl font-semibold text-fg/10">
              {i + 1}
            </span>
            <Icon aria-hidden className="size-5 text-accent" />
            <h3 className="mt-3 font-display text-sm font-semibold">{title}</h3>
            <p className="mt-1.5 text-xs text-muted">{text}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12">The honest bits</h2>
      <ul>
        <li>
          <strong>No official-status claims</strong> - GPLMart is independent, not affiliated with Shopify,
          Automattic or any plugin vendor.
        </li>
        <li>
          <strong>Original code only</strong> - every product on GPLMart is code we wrote. No third-party bundles,
          no nulled software, no scraped content - the page always says exactly what you get.
        </li>
        <li>
          <strong>Instant access after payment</strong> - digital downloads unlock automatically and an account
          is created for you; software keys arrive on WhatsApp and email.
        </li>
        <li>
          <strong>Not a subscription</strong> - every product is a one-time purchase in INR. No renewal, no monthly charge.
        </li>
      </ul>

      <div className="not-prose mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/install" variant="secondary">
          Free install guide <ArrowRight aria-hidden className="size-4" />
        </ButtonLink>
        <ButtonLink href="/playground" variant="secondary">
          Try the free playground <ArrowRight aria-hidden className="size-4" />
        </ButtonLink>
        <ButtonLink href="/software">
          Shop the store <ArrowRight aria-hidden className="size-4" />
        </ButtonLink>
      </div>
    </InfoPage>
  );
}
