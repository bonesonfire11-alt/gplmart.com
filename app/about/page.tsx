import Link from "next/link";
import { Download, Globe2, MapPin, Newspaper, Scale, SearchCheck } from "lucide-react";
import { InfoPage, infoMetadata } from "@/components/ui/info-page";
import { Badge } from "@/components/ui/badge";

export const metadata = infoMetadata(
  "About GPLMart",
  "GPLMart is an independent technology publication - long-form software reviews, AI tool comparisons, ranked roundups and practical guides - plus a store for original digital products.",
  "/about",
);

const pillars = [
  {
    icon: SearchCheck,
    tag: "Editorial",
    title: "Reviews & comparisons",
    text: "In-depth, scored reviews and head-to-head comparisons of software, AI tools, hosting, VPNs and more - written at official US pricing, with honest weaknesses and no sponsored scores.",
  },
  {
    icon: Newspaper,
    tag: "Daily",
    title: "Guides, explainers & analysis",
    text: "New long-form articles every day across twelve categories - AI tools and models, AI video, hosting, security, streaming, developer tools and everyday tech. Minimum 2,000 words, written to actually help.",
  },
  {
    icon: Scale,
    tag: "Ranked",
    title: "Best-of roundups",
    text: "Ranked picks per category with a clear testing methodology - why each product ranks where it does, what it costs, and who it is genuinely best for.",
  },
  {
    icon: Download,
    tag: "Store",
    title: "Original digital products",
    text: "Tools we build ourselves: spreadsheet systems, ebooks with resell rights, template kits, swipe files, AI skill packs and the Shopify Liquid code bundle. Instant download, priced per item, no subscriptions.",
  },
];

const principles = [
  {
    title: "Independence first",
    text: "No vendor input on verdicts, no paid placements, no sponsored scores. When we review a product we cover what it does well and where it falls short - including pricing practices we think are unfair to buyers.",
  },
  {
    title: "Long-form or nothing",
    text: "Every article is at least 2,000 words of substance: specific steps, real numbers, official prices and concrete examples. We would rather publish six strong articles a day than sixty thin ones.",
  },
  {
    title: "Written for real users",
    text: "We write for people deciding what to buy and how to use it - not for other journalists. Every guide ends with something you can act on, and every review ends with who should buy and who should skip.",
  },
  {
    title: "Transparent about money",
    text: "GPLMart earns through advertising and, where noted, affiliate links and our own digital products. Editorial conclusions are never for sale, and advertising never changes a score or a ranking.",
  },
];

export default function AboutPage() {
  return (
    <InfoPage
      title="About GPLMart"
      description="An independent technology publication - reviews, comparisons, roundups and guides - plus a store for original digital products."
    >
      <h2>What GPLMart is</h2>
      <p>
        GPLMart is an independent technology publication for US and international readers. We cover the
        software, AI tools and services people actually use - what they cost at official prices, what they do
        well, where they fall short, and which one is right for which kind of user. New long-form articles are
        published every day: reviews with honest scores, head-to-head comparisons, ranked roundups, practical
        how-to guides and clear-eyed analysis of where technology is heading.
      </p>
      <p>
        Alongside the publication, GPLMart sells a small catalog of original digital products we build
        ourselves - spreadsheet systems, ebooks, template kits, AI skill packs and the Shopify Liquid code
        bundle. Every item is a one-time purchase with instant delivery. The store funds the publication; it
        never influences it.
      </p>

      <h2>What we publish</h2>
      <div className="not-prose mt-5 grid gap-4 sm:grid-cols-2">
        {pillars.map(({ icon: Icon, tag, title, text }) => (
          <div key={title} className="rounded-2xl border border-line bg-ink-900/60 p-5">
            <div className="flex items-center justify-between">
              <Icon aria-hidden className="size-5 text-accent" />
              <Badge>{tag}</Badge>
            </div>
            <h3 className="mt-3 font-display text-base font-semibold">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </div>

      <h2>How we work</h2>
      <div className="not-prose mt-5 grid gap-4 sm:grid-cols-2">
        {principles.map((p) => (
          <div key={p.title} className="rounded-2xl border border-line bg-ink-900/60 p-5">
            <h3 className="font-display text-base font-semibold">{p.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p>
          </div>
        ))}
      </div>

      <h2>Where we are</h2>
      <div className="not-prose mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-ink-900/60 p-5">
          <p className="flex items-center gap-1.5 font-display text-base font-semibold">
            <MapPin aria-hidden className="size-4 text-accent" /> India
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            Ramanashree Arcade, 18, Mahatma Gandhi Rd,<br />
            Craig Park Layout, Ashok Nagar,<br />
            Bengaluru, Karnataka 560001
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-ink-900/60 p-5">
          <p className="flex items-center gap-1.5 font-display text-base font-semibold">
            <MapPin aria-hidden className="size-4 text-accent" /> United States
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            202 Main Street,<br />
            Wasco, Oregon 97065
          </p>
        </div>
      </div>
      <p className="mt-4 flex items-center gap-2 text-sm text-muted">
        <Globe2 aria-hidden className="size-4 text-accent" />
        GPLMart publishes for a worldwide audience - all pricing in articles is official US pricing.
      </p>

      <h2>Independence</h2>
      <p>
        GPLMart is an independent publication. It is not affiliated with, endorsed by or sponsored by
        Microsoft, Google, OpenAI, Adobe, Shopify or any other vendor we cover. Product and platform names
        belong to their respective owners. See the <Link href="/disclaimer">disclaimer</Link>.
      </p>
    </InfoPage>
  );
}
