import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Code2, Download, FileCode2, KeyRound, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { examples } from "@/lib/playground/examples";
import { packs } from "@/lib/packs";
import { software } from "@/lib/software";
import { getCatalog } from "@/lib/products";

export const metadata: Metadata = {
  title: "Resource library",
  description:
    "Browse the GPLMart store: software licenses, the Shopify Liquid bundle, digital products, ebooks and free AI prompts - every item priced individually.",
  alternates: { canonical: "/library" },
};

const catalog = getCatalog().items;
const ebookCount = catalog.filter((p) => p.category === "ebook").length;
const productCount = catalog.filter((p) => p.category !== "ebook").length;
const softwareCount = software.length;

const sections = [
  {
    icon: KeyRound,
    title: "Software licenses",
    tag: `${softwareCount} products`,
    text: "Genuine licenses at reseller prices - Filmora Pro, Canva Pro, Microsoft 365, Windows, NordVPN, ChatGPT Plus, Adobe and more. Pay per product, delivered instantly.",
    href: "/software",
    cta: "Browse software",
    accent: true,
  },
  {
    icon: Code2,
    title: "Shopify Liquid codes & snippets",
    tag: `${examples.length} components + ${packs.length} packs`,
    text: "Original sections, snippets and curated packs - product pages, cart, checkout, trust, marketing and navigation. Preview live, copy clean Liquid, download packs as zips.",
    href: "/snippets",
    cta: "Browse snippets",
    accent: true,
  },
  {
    icon: Download,
    title: "Digital products",
    tag: `${productCount} products`,
    text: "AI skill packs for ecommerce agents plus code products - every download is a zip, unlocked instantly after purchase.",
    href: "/products",
    cta: "Browse products",
  },
  {
    icon: BookOpen,
    title: "Ebooks",
    tag: `${ebookCount} titles`,
    text: "In-depth playbooks on high-demand topics - Shopify launches, Meta ads, product research and AI-powered selling. Downloadable PDFs, instant after purchase.",
    href: "/ebooks",
    cta: "Browse ebooks",
    accent: true,
  },
  {
    icon: Sparkles,
    title: "AI prompts",
    tag: "Free",
    text: "Battle-tested prompts for store copy, product descriptions, marketing and support - free for everyone, no account needed.",
    href: "/prompts",
    cta: "Get free prompts",
    accent: true,
  },
] as const;

export default function LibraryPage() {
  return (
    <>
      <PageHeader
        title="Resource library"
        description="The whole GPLMart store in one place - pick a category to browse."
        crumbs={[{ label: "Library" }]}
      />
      <Container className="py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-accent/40 bg-accent/10 p-5">
          <div>
            <h2 className="font-display text-lg font-semibold">Pay per product - no subscriptions</h2>
            <p className="mt-1 text-sm text-muted">
              Add anything to your cart and check out once. Software keys arrive on WhatsApp/email; digital downloads unlock instantly.
            </p>
          </div>
          <ButtonLink href="/products/shopify-liquid-code-bundle" className="shrink-0">
            Liquid bundle - ₹1,499
          </ButtonLink>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group flex h-full flex-col rounded-2xl border border-line bg-ink-900/70 p-6 transition hover:-translate-y-1 hover:border-accent/50"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="grid size-11 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                  <s.icon aria-hidden className="size-5" />
                </span>
                <Badge className={"accent" in s && s.accent ? "border-mint/40 bg-mint/10 text-mint" : "border-line-strong text-subtle"}>
                  {s.tag}
                </Badge>
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold group-hover:text-accent">{s.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.text}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                {s.cta} <ArrowRight aria-hidden className="size-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}

          <div className="flex h-full flex-col rounded-2xl border border-accent/40 bg-accent/10 p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="grid size-11 place-items-center rounded-xl border border-accent/40 bg-accent/15 text-accent">
                <FileCode2 aria-hidden className="size-5" />
              </span>
            </div>
            <h2 className="mt-4 font-display text-lg font-semibold">One cart. Everything.</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
              Software licenses, the Liquid bundle, skill packs, ebooks and template kits - all priced per
              item. Add to cart, pay once, get everything instantly. 30-day money-back guarantee.
            </p>
            <ButtonLink href="/cart" className="mt-5 w-full">
              View cart
            </ButtonLink>
          </div>
        </div>
      </Container>
    </>
  );
}
