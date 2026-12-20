import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, BadgeCheck, Check, Headset, KeyRound, MonitorSmartphone, ShieldCheck, Zap } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { AddToCartButton, BuyNowButton } from "@/components/cart/add-to-cart";
import { getSoftware, software } from "@/lib/software";
import { softwareJsonLd, jsonLdPayload } from "@/lib/seo";
import { formatINR } from "@/lib/store";
import { whatsappNumber } from "@/lib/env";

export function generateStaticParams() {
  return software.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getSoftware(slug);
  if (!p) return { title: "Software license" };
  return {
    title: `${p.name} - ${p.tagline} | GPLMart`,
    description: p.description.slice(0, 155),
    keywords: [p.name.toLowerCase(), p.name, p.category.toLowerCase(), "software license india", "license key india", "cheap software", "reseller price", "instant delivery"],
    alternates: { canonical: `/software/${p.slug}` },
  };
}

const deliveryLabel = { "license-key": "License key", account: "Account login", file: "Download file" } as const;

const steps = [
  { icon: Zap, title: "Pay securely", text: "Razorpay checkout - UPI, cards, netbanking & wallets." },
  { icon: KeyRound, title: "Get your license", text: "Key or login sent to your WhatsApp & email within minutes." },
  { icon: MonitorSmartphone, title: "Activate & use", text: "Follow the quick activation guide - usually under 5 minutes." },
];

export default async function SoftwareDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getSoftware(slug);
  if (!p) notFound();
  const price = formatINR(p.pricePaise);
  const related = software.filter((s) => s.category === p.category && s.slug !== p.slug).slice(0, 3);
  const wa = whatsappNumber();
  const waUrl = wa
    ? `https://wa.me/${wa}?text=${encodeURIComponent(`Hi! I'm interested in ${p.name} (${price}). Is it in stock?`)}`
    : null;

  return (
    <>
      <PageHeader
        title={p.name}
        description={p.description}
        crumbs={[{ label: "Home", href: "/" }, { label: "Software", href: "/software" }, { label: p.name }]}
      />
      <Container className="py-10">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdPayload(softwareJsonLd(p)) }} />

        {/* Product visual banner */}
        <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 p-6 sm:p-8">
          <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
          <div aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full bg-accent/15 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-0 hidden h-full w-1/3 min-w-40 sm:block">
            <Image src={`/img/products/${p.slug}.svg`} alt="" fill sizes="30vw" className="object-cover object-left opacity-90 [mask-image:linear-gradient(to_left,black_55%,transparent)]" />
          </div>
          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-accent/30 bg-accent/10 text-accent">
                <KeyRound aria-hidden className="size-7" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-subtle">{p.category}</p>
                <h2 className="mt-0.5 font-display text-2xl font-semibold sm:text-3xl">{p.name}</h2>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge className="border-mint/40 bg-mint/10 text-mint">In stock</Badge>
              <Badge className="border-mint/40 bg-mint/10 text-mint">Instant delivery</Badge>
              <Badge className="border-accent/40 bg-accent/10 text-accent">{deliveryLabel[p.delivery]}</Badge>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0">
            <p className="font-display text-xl font-semibold text-accent">{p.tagline}</p>
            <h2 className="mt-8 font-display text-xl font-semibold">What you get</h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 rounded-lg border border-line bg-ink-900/60 px-4 py-3 text-sm">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
                  {f}
                </li>
              ))}
            </ul>

            {/* How ordering works */}
            <h2 className="mt-10 font-display text-xl font-semibold">How ordering works</h2>
            <ol className="mt-4 grid gap-3 sm:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="rounded-xl border border-line bg-ink-900/60 p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 place-items-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                      <s.icon aria-hidden className="size-4" />
                    </span>
                    <p className="font-display text-sm font-semibold">
                      <span className="mr-1.5 text-accent">{i + 1}.</span>{s.title}
                    </p>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>

            <div className="mt-6 rounded-xl border border-line-strong bg-ink-900/60 px-5 py-4 text-sm text-muted">
              <span className="font-semibold text-fg">Delivery:</span> {p.delivery === "license-key"
                ? "your license key or login is sent to your WhatsApp number and email within minutes of payment confirmation."
                : p.delivery === "account"
                  ? "login credentials for the account are sent to your WhatsApp number and email within minutes of payment confirmation."
                  : "the file is delivered to your email right after payment."}{" "}
              Orders are processed manually - if delivery is delayed beyond a few hours, message us on WhatsApp.
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-line bg-ink-900/60 px-5 py-4 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck aria-hidden className="size-4 text-mint" /> Replacement if the key fails</span>
              <span className="inline-flex items-center gap-1.5"><BadgeCheck aria-hidden className="size-4 text-mint" /> Activation guaranteed</span>
              <span className="inline-flex items-center gap-1.5"><Headset aria-hidden className="size-4 text-mint" /> WhatsApp support</span>
              {waUrl && (
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="ml-auto font-medium text-accent underline">
                  Ask a question
                </a>
              )}
            </div>

            {related.length > 0 && (
              <div className="mt-10">
                <h2 className="font-display text-xl font-semibold">Customers also buy</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {related.map((r) => (
                    <Link key={r.slug} href={`/software/${r.slug}`} className="rounded-xl border border-line bg-ink-900/60 p-4 transition hover:border-accent/50">
                      <p className="font-display text-sm font-semibold">{r.name}</p>
                      <p className="mt-1 text-sm text-accent">{formatINR(r.pricePaise)}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="h-fit rounded-2xl border border-line-strong bg-ink-900 p-6 lg:sticky lg:top-24">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="font-display text-3xl font-semibold">{price}</p>
                <p className="mt-1 text-sm text-muted">one-time - no hidden renewals</p>
              </div>
              <Badge className="border-mint/40 bg-mint/10 text-mint">In stock</Badge>
            </div>
            <div className="mt-4 grid gap-2.5">
              <BuyNowButton kind="sw" slug={p.slug} pricePaise={p.pricePaise} label={`Buy now · ${price}`} />
              <AddToCartButton kind="sw" slug={p.slug} pricePaise={p.pricePaise} variant="secondary" label="Add to cart" className="w-full" />
              {p.affiliateUrl && (
                <a
                  href={p.affiliateUrl}
                  target="_blank"
                  rel="noopener sponsored"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line-strong bg-transparent px-4 py-2.5 text-sm font-medium text-muted transition hover:border-accent/50 hover:text-ink-50"
                >
                  Buy from official store <ArrowUpRight aria-hidden className="size-4" />
                </a>
              )}
            </div>
            <ul className="mt-4 space-y-1.5 text-xs text-subtle">
              <li className="flex items-center gap-2"><Check aria-hidden className="size-3.5 text-mint" /> UPI, cards, netbanking & wallets via Razorpay</li>
              <li className="flex items-center gap-2"><Check aria-hidden className="size-3.5 text-mint" /> Delivery to WhatsApp + email</li>
              <li className="flex items-center gap-2"><Check aria-hidden className="size-3.5 text-mint" /> Order reference for tracking & support</li>
            </ul>
            <p className="mt-4 text-xs text-subtle">
              Also need digital tools?{" "}
              <Link href="/products" className="text-accent underline">Browse digital products</Link> - skill packs,
              ebooks, templates and the Shopify Liquid bundle, all priced per item.
            </p>
          </aside>
        </div>
      </Container>
    </>
  );
}
