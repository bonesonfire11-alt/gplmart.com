import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, FlaskConical, Package, ShoppingBag, Wrench } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Shopify tools - Liquid snippets, playground & packs",
  description:
    "GPLMart's Shopify toolkit: 200+ free Liquid snippets and sections with live previews, the interactive playground, curated snippet packs and the complete Liquid code bundle.",
  alternates: { canonical: "/shopify" },
};

const sections = [
  {
    href: "/snippets",
    icon: Code2,
    title: "Liquid snippets library",
    blurb: "200+ copy-ready Shopify Liquid snippets and sections - every one with a live preview before you copy. Free samples, no account needed.",
    tag: "200+ snippets",
  },
  {
    href: "/playground",
    icon: FlaskConical,
    title: "Liquid playground",
    blurb: "Test and customize Liquid code interactively - tweak the markup, preview the result, then copy it straight into your theme.",
    tag: "Interactive",
  },
  {
    href: "/packs",
    icon: Package,
    title: "Snippet packs",
    blurb: "Curated collections for common store builds - product pages, carts, navigation, trust sections. Everything grouped by what you are building.",
    tag: "Curated",
  },
  {
    href: "/tools/liquid-check",
    icon: Wrench,
    title: "Free Liquid checker",
    blurb: "Paste a snippet and catch common mistakes before they hit your live theme - unclosed tags, wrong filters, deprecated objects.",
    tag: "Free tool",
  },
  {
    href: "/products/shopify-liquid-code-bundle",
    icon: ShoppingBag,
    title: "The complete Liquid bundle",
    blurb: "Every snippet, section and template in one download - the full library plus commercial-use licensing, updated as the collection grows.",
    tag: "Complete",
  },
] as const;

export default function ShopifyHub() {
  return (
    <>
      <PageHeader
        title="Shopify tools"
        description="The toolkit side of GPLMart: the web's most copyable Liquid snippet library, an interactive playground, curated packs and the complete bundle - built for merchants and theme developers."
        crumbs={[{ label: "Home", href: "/" }, { label: "Shopify tools" }]}
      />
      <Container className="py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.href}
                href={s.href}
                className="group flex flex-col rounded-2xl border border-line bg-ink-900/60 p-6 transition hover:border-accent/50"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl border border-line bg-ink-950">
                    <Icon aria-hidden className="size-5 text-accent" />
                  </span>
                  <span className="rounded-full bg-accent/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent">
                    {s.tag}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-lg font-semibold transition group-hover:text-accent">{s.title}</h2>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{s.blurb}</p>
                <p className="mt-4 flex items-center gap-1 text-sm font-semibold text-accent">
                  Open <ArrowRight aria-hidden className="size-4 transition group-hover:translate-x-0.5" />
                </p>
              </Link>
            );
          })}
        </div>

        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-muted">
          GPLMart is primarily a software publication - these tools predate it and remain free and maintained
          because merchants rely on them. New here? Start with the{" "}
          <Link href="/snippets" className="text-accent underline">snippet library</Link>, or read our{" "}
          <Link href="/topics/ecommerce-business" className="text-accent underline">e-commerce coverage</Link>.
        </p>
      </Container>
    </>
  );
}
