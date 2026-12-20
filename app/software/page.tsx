import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, KeyRound, ShieldCheck, Zap } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { FaqList } from "@/components/ui/faq";
import { AddToCartButton } from "@/components/cart/add-to-cart";
import { software, softwareByCategory } from "@/lib/software";
import { formatINR } from "@/lib/store";
import { faqJsonLd, jsonLdPayload } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Software licenses - Filmora, Canva, Office, VPN & AI tools",
  description:
    "Software licenses and subscriptions at reseller prices: Filmora Pro, Canva Pro, CapCut, NordVPN, ChatGPT Plus, Perplexity and more. Instant delivery, INR pricing.",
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

const faqs = [
  {
    question: "Will my key or login work?",
    answer:
      "Every product is verified before delivery and covered by our activation guarantee. If a key or login ever fails, we replace it or refund you - no questions.",
  },
  {
    question: "How and when do I get my license?",
    answer:
      "Right after your payment is confirmed, your license key or account login is sent to the WhatsApp number and email you enter at checkout - usually within minutes. Keep your order reference handy for support.",
  },
  {
    question: "How do I pay?",
    answer:
      "Secure checkout via Razorpay - UPI, credit/debit cards, netbanking and popular wallets. Card details never touch our servers.",
  },
  {
    question: "What if the license stops working?",
    answer:
      "Contact us on WhatsApp with your order reference. Working licenses are replaced or refunded as per the refund policy.",
  },
  {
    question: "Do software licenses include support?",
    answer:
      "Yes - WhatsApp support for activation help and delivery questions. Product usage questions are covered by the software vendor's own support where applicable.",
  },
  {
    question: "Can I buy software and digital products together?",
    answer:
      "Yes - add anything to your cart and check out once. Software licenses are delivered to your WhatsApp/email; digital products unlock instantly in your account.",
  },
];

const steps = [
  { icon: KeyRound, title: "Pick your license", text: "Choose from video, design, office, VPN, AI and security software." },
  { icon: Zap, title: "Pay securely", text: "Razorpay checkout - UPI, cards, netbanking. Takes under a minute." },
  { icon: Check, title: "Get your key", text: "License or login arrives on WhatsApp & email - usually within minutes." },
];

export default function SoftwarePage() {
  const groups = softwareByCategory();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdPayload(faqJsonLd(faqs)) }} />
      <PageHeader
        title="Software licenses"
        description={`${software.length} software licenses and subscriptions at reseller prices. Pay securely with Razorpay - your key or login is delivered right after payment.`}
        crumbs={[{ label: "Home", href: "/" }, { label: "Software" }]}
      />
      <Container className="py-10">
        <div className="grid gap-4 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.title} className="rounded-2xl border border-line bg-ink-900/60 p-5">
              <s.icon aria-hidden className="size-6 text-accent" />
              <h2 className="mt-3 font-display text-base font-semibold">{s.title}</h2>
              <p className="mt-1.5 text-sm text-muted">{s.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-line bg-ink-900/60 p-5">
            <ShieldCheck aria-hidden className="size-6 text-accent" />
            <h2 className="mt-3 font-display text-base font-semibold">Activation guarantee</h2>
            <p className="mt-1.5 text-sm text-muted">Verified before delivery - replacement or refund if a key or login ever fails.</p>
          </div>
          <div className="rounded-2xl border border-line bg-ink-900/60 p-5">
            <Zap aria-hidden className="size-6 text-accent" />
            <h2 className="mt-3 font-display text-base font-semibold">Instant delivery</h2>
            <p className="mt-1.5 text-sm text-muted">Keys and logins sent to your WhatsApp and email minutes after payment.</p>
          </div>
          <div className="rounded-2xl border border-line bg-ink-900/60 p-5">
            <Check aria-hidden className="size-6 text-accent" />
            <h2 className="mt-3 font-display text-base font-semibold">Reseller pricing</h2>
            <p className="mt-1.5 text-sm text-muted">The same software, a fraction of the retail price. Pay only for what you need.</p>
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
                <div
                  key={p.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-ink-900/60 transition hover:border-accent/50"
                >
                  <Link href={`/software/${p.slug}`} className="block">
                    <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-ink-950">
                      <Image
                        src={`/img/products/${p.slug}.svg`}
                        alt={p.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  </Link>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <Badge>{p.category}</Badge>
                      {p.badge && <Badge className="border-accent/40 bg-accent/10 text-accent">{p.badge}</Badge>}
                    </div>
                    <Link href={`/software/${p.slug}`}>
                      <h3 className="mt-3 font-display text-base font-semibold group-hover:text-accent">{p.name}</h3>
                    </Link>
                    <p className="mt-1 text-sm text-accent">{p.tagline}</p>
                    <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted">{p.description}</p>
                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
                      <span className="font-display text-lg font-semibold">{formatINR(p.pricePaise)}</span>
                      <AddToCartButton kind="sw" slug={p.slug} pricePaise={p.pricePaise} size="md" label="Add" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        <p className="mt-10 rounded-xl border border-line-strong bg-ink-900/60 px-5 py-4 text-sm text-muted">
          Looking for digital tools instead? Browse{" "}
          <Link href="/products" className="text-accent underline">digital products</Link> - skill packs,
          ebooks, spreadsheets, templates and the complete Shopify Liquid bundle, all priced per item.
        </p>

        <section className="mt-12 border-t border-line pt-10">
          <h2 className="font-display text-2xl font-semibold">Software license FAQs</h2>
          <div className="mt-5">
            <FaqList items={faqs} />
          </div>
        </section>
      </Container>
    </>
  );
}
