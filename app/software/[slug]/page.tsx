import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, KeyRound, Zap } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { SoftwareCheckoutForm } from "@/components/checkout/software-checkout-form";
import { getSoftware, software } from "@/lib/software";
import { softwareJsonLd, jsonLdPayload } from "@/lib/seo";
import { formatOfferPrice } from "@/lib/offer";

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
    keywords: [p.name.toLowerCase(), p.name, p.category.toLowerCase(), "software license india", "genuine key", "cheap software", "reseller price", "instant delivery"],
    alternates: { canonical: `/software/${p.slug}` },
  };
}

const deliveryLabel = { "license-key": "License key", account: "Account login", file: "Download file" } as const;

export default async function SoftwareDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getSoftware(slug);
  if (!p) notFound();
  const price = formatOfferPrice(p.pricePaise);
  const related = software.filter((s) => s.category === p.category && s.slug !== p.slug).slice(0, 3);

  return (
    <>
      <PageHeader
        title={p.name}
        description={p.description}
        crumbs={[{ label: "Home", href: "/" }, { label: "Software", href: "/software" }, { label: p.name }]}
      />
      <Container className="py-10">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdPayload(softwareJsonLd(p)) }} />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0">
            <div className="flex flex-wrap gap-2">
              <Badge>{p.category}</Badge>
              <Badge className="border-mint/40 bg-mint/10 text-mint">{deliveryLabel[p.delivery]}</Badge>
              {p.badge && <Badge className="border-accent/40 bg-accent/10 text-accent">{p.badge}</Badge>}
              <Badge className="border-mint/40 bg-mint/10 text-mint">INR pricing</Badge>
            </div>
            <p className="mt-4 font-display text-xl font-semibold text-accent">{p.tagline}</p>
            <h2 className="mt-8 font-display text-xl font-semibold">What you get</h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 rounded-lg border border-line bg-ink-900/60 px-4 py-3 text-sm">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-xl border border-line-strong bg-ink-900/60 px-5 py-4 text-sm text-muted">
              <span className="font-semibold text-fg">Delivery:</span> {p.delivery === "license-key"
                ? "a genuine license key is sent to your WhatsApp number and email within minutes of payment confirmation."
                : p.delivery === "account"
                  ? "login credentials for the account are sent to your WhatsApp number and email within minutes of payment confirmation."
                  : "the file is delivered to your email right after payment."}{" "}
              Orders are processed manually - if delivery is delayed beyond a few hours, message us on WhatsApp.
            </div>
            {related.length > 0 && (
              <div className="mt-10">
                <h2 className="font-display text-xl font-semibold">Related licenses</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {related.map((r) => (
                    <Link key={r.slug} href={`/software/${r.slug}`} className="rounded-xl border border-line bg-ink-900/60 p-4 transition hover:border-accent/50">
                      <p className="font-display text-sm font-semibold">{r.name}</p>
                      <p className="mt-1 text-sm text-accent">{formatOfferPrice(r.pricePaise)}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <aside className="h-fit rounded-2xl border border-line-strong bg-ink-900 p-6 lg:sticky lg:top-24">
            <KeyRound aria-hidden className="size-6 text-accent" />
            <p className="mt-3 font-display text-3xl font-semibold">{price}</p>
            <p className="mt-1 text-sm text-muted">one-time - no hidden renewals</p>
            <div className="mt-4">
              <SoftwareCheckoutForm slug={p.slug} name={p.name} price={price} />
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-xs text-subtle">
              <Zap aria-hidden className="size-3.5 text-accent" /> Instant delivery via WhatsApp + email
            </p>
            <p className="mt-3 text-xs text-subtle">
              Also need digital tools?{" "}
              <Link href="/products" className="text-accent underline">Browse digital products</Link> - all included in{" "}
              <Link href="/checkout" className="text-accent underline">all-access</Link>.
            </p>
          </aside>
        </div>
      </Container>
    </>
  );
}
