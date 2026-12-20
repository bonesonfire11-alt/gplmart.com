import type { Metadata } from "next";
import Link from "next/link";
import { Check, KeyRound } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { software, softwareByCategory } from "@/lib/software";
import { formatOfferPrice } from "@/lib/offer";

export const metadata: Metadata = {
  title: "Software licenses - Filmora, Canva, Office, VPN & AI tools",
  description:
    "Genuine software licenses at reseller prices: Filmora Pro, Canva Pro, Microsoft 365, Windows, NordVPN, ChatGPT Plus, Adobe and more. Instant delivery, INR pricing.",
  keywords: [
    "filmora pro price",
    "canva pro india",
    "microsoft 365 price",
    "windows 11 pro key",
    "nordvpn india",
    "chatgpt plus india",
    "adobe photoshop price",
    "software license india",
    "cheap software keys",
    "filmora lifetime",
  ],
  alternates: { canonical: "/software" },
};

export default function SoftwarePage() {
  const groups = softwareByCategory();

  return (
    <>
      <PageHeader
        title="Software licenses"
        description={`${software.length} genuine software licenses at reseller prices. Pay securely with Razorpay - your key or login is delivered right after payment.`}
        crumbs={[{ label: "Home", href: "/" }, { label: "Software" }]}
      />
      <Container className="py-10">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-line bg-ink-900/60 p-5">
            <KeyRound aria-hidden className="size-6 text-accent" />
            <h2 className="mt-3 font-display text-base font-semibold">License keys & logins</h2>
            <p className="mt-1.5 text-sm text-muted">Genuine licenses and account access - delivered instantly after payment.</p>
          </div>
          <div className="rounded-2xl border border-line bg-ink-900/60 p-5">
            <Check aria-hidden className="size-6 text-accent" />
            <h2 className="mt-3 font-display text-base font-semibold">Reseller pricing</h2>
            <p className="mt-1.5 text-sm text-muted">The same software, a fraction of the retail price. No subscriptions hidden.</p>
          </div>
          <div className="rounded-2xl border border-line bg-ink-900/60 p-5">
            <Check aria-hidden className="size-6 text-accent" />
            <h2 className="mt-3 font-display text-base font-semibold">Secure checkout</h2>
            <p className="mt-1.5 text-sm text-muted">Razorpay payments - UPI, cards, netbanking. Instant order confirmation.</p>
          </div>
        </div>

        {groups.map((g) => (
          <section key={g.category} className="mt-12 scroll-mt-24">
            <div className="mb-5 flex items-end justify-between gap-4 border-t border-line pt-10">
              <h2 className="font-display text-2xl font-semibold">{g.category}</h2>
              <span className="font-mono text-sm text-subtle">{g.items.length} item{g.items.length === 1 ? "" : "s"}</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((p) => (
                <Link
                  key={p.slug}
                  href={`/software/${p.slug}`}
                  className="group flex flex-col rounded-2xl border border-line bg-ink-900/60 p-5 transition hover:border-accent/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge>{p.category}</Badge>
                    {p.badge && <Badge className="border-accent/40 bg-accent/10 text-accent">{p.badge}</Badge>}
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold group-hover:text-accent">{p.name}</h3>
                  <p className="mt-1 text-sm text-accent">{p.tagline}</p>
                  <p className="mt-2 line-clamp-3 text-sm text-muted">{p.description}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                    <span className="font-display text-lg font-semibold text-fg">{formatOfferPrice(p.pricePaise)}</span>
                    <span className="flex items-center gap-1 text-sm text-accent">
                      View <span aria-hidden>→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <p className="mt-10 rounded-xl border border-line-strong bg-ink-900/60 px-5 py-4 text-sm text-muted">
          Looking for digital tools instead? Every software purchase is separate from{" "}
          <Link href="/products" className="text-accent underline">digital products</Link>, which are all included in{" "}
          <Link href="/checkout" className="text-accent underline">all-access membership ({formatOfferPrice()})</Link>.
        </p>
      </Container>
    </>
  );
}
