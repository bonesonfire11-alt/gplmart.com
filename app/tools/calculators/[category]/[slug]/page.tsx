import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpenCheck, CalendarDays, ExternalLink, FileText } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { AdSlot } from "@/components/tools/ad-slot";
import { absoluteUrl } from "@/lib/site";
import { breadcrumbJsonLd, faqJsonLd, jsonLdPayload } from "@/lib/seo";
import { calculators, getCalculator, calculatorUrl, relatedCalculators } from "@/lib/tools/registry";
import { calculatorCategories } from "@/lib/tools/taxonomy";
import ProfitMarginRuntime from "@/components/tools/runtimes/profit-margin";
import MarkupRuntime from "@/components/tools/runtimes/markup";
import RoasRuntime from "@/components/tools/runtimes/roas";
import BreakEvenRuntime from "@/components/tools/runtimes/break-even";
import PercentageRuntime from "@/components/tools/runtimes/percentage";
import ShopifyProfitRuntime from "@/components/tools/runtimes/shopify-profit";
import ShopifyFeeRuntime from "@/components/tools/runtimes/shopify-fee";
import DropshippingProfitRuntime from "@/components/tools/runtimes/dropshipping-profit";
import ProductPricingRuntime from "@/components/tools/runtimes/product-pricing";
import PaymentProcessingFeeRuntime from "@/components/tools/runtimes/payment-processing-fee";
import MarketplaceFeeRuntime from "@/components/tools/runtimes/marketplace-fee";
import DiscountRuntime from "@/components/tools/runtimes/discount";
import BreakEvenRoasRuntime from "@/components/tools/runtimes/break-even-roas";
import GoogleAdsRoiRuntime from "@/components/tools/runtimes/google-ads-roi";
import FacebookAdsCostRuntime from "@/components/tools/runtimes/facebook-ads-cost";
import ConversionRateRuntime from "@/components/tools/runtimes/conversion-rate";
import CtrRuntime from "@/components/tools/runtimes/ctr";
import CpcRuntime from "@/components/tools/runtimes/cpc";
import CpmRuntime from "@/components/tools/runtimes/cpm";
import CpaRuntime from "@/components/tools/runtimes/cpa";
import CustomerAcquisitionCostRuntime from "@/components/tools/runtimes/customer-acquisition-cost";
import CustomerLifetimeValueRuntime from "@/components/tools/runtimes/customer-lifetime-value";
import AdsenseRevenueRuntime from "@/components/tools/runtimes/adsense-revenue";
import EmailMarketingRoiRuntime from "@/components/tools/runtimes/email-marketing-roi";
import AffiliateCommissionRuntime from "@/components/tools/runtimes/affiliate-commission";
import FreelanceHourlyRateRuntime from "@/components/tools/runtimes/freelance-hourly-rate";
import HourlyToAnnualSalaryRuntime from "@/components/tools/runtimes/hourly-to-annual-salary";
import SalesTaxRuntime from "@/components/tools/runtimes/sales-tax";
import GstRuntime from "@/components/tools/runtimes/gst";
import VatRuntime from "@/components/tools/runtimes/vat";

const calculatorRuntimes = {
  "profit-margin": ProfitMarginRuntime,
  markup: MarkupRuntime,
  roas: RoasRuntime,
  "break-even": BreakEvenRuntime,
  percentage: PercentageRuntime,
  "shopify-profit": ShopifyProfitRuntime,
  "shopify-fee": ShopifyFeeRuntime,
  "dropshipping-profit": DropshippingProfitRuntime,
  "product-pricing": ProductPricingRuntime,
  "payment-processing-fee": PaymentProcessingFeeRuntime,
  "marketplace-fee": MarketplaceFeeRuntime,
  discount: DiscountRuntime,
  "break-even-roas": BreakEvenRoasRuntime,
  "google-ads-roi": GoogleAdsRoiRuntime,
  "facebook-ads-cost": FacebookAdsCostRuntime,
  "conversion-rate": ConversionRateRuntime,
  ctr: CtrRuntime,
  cpc: CpcRuntime,
  cpm: CpmRuntime,
  cpa: CpaRuntime,
  "customer-acquisition-cost": CustomerAcquisitionCostRuntime,
  "customer-lifetime-value": CustomerLifetimeValueRuntime,
  "adsense-revenue": AdsenseRevenueRuntime,
  "email-marketing-roi": EmailMarketingRoiRuntime,
  "affiliate-commission": AffiliateCommissionRuntime,
  "freelance-hourly-rate": FreelanceHourlyRateRuntime,
  "hourly-to-annual-salary": HourlyToAnnualSalaryRuntime,
  "sales-tax": SalesTaxRuntime,
  gst: GstRuntime,
  vat: VatRuntime,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return calculators.map((tool) => ({ category: tool.category, slug: tool.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; slug: string }> }): Promise<Metadata> {
  const { category, slug } = await params;
  const tool = getCalculator(category, slug);
  if (!tool) return {};
  const path = calculatorUrl(tool);
  return {
    title: `${tool.title} - Free Online Calculator`,
    description: tool.description,
    keywords: tool.keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "GPLMart",
      title: `${tool.title} | GPLMart`,
      description: tool.description,
      url: path,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: tool.title }],
    },
    twitter: { card: "summary_large_image", title: `${tool.title} | GPLMart`, description: tool.description },
  };
}

function formatReviewedDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export default async function CalculatorPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  const tool = getCalculator(category, slug);
  if (!tool) notFound();
  const categoryInfo = calculatorCategories[tool.category];
  const path = calculatorUrl(tool);
  const related = relatedCalculators(tool);
  const Runtime = calculatorRuntimes[tool.id];

  const webApplicationLd = {
    "@type": "WebApplication",
    "@id": absoluteUrl(`${path}#webapplication`),
    name: tool.title,
    url: absoluteUrl(path),
    description: tool.description,
    applicationCategory: categoryInfo.name,
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript for interactive calculations",
    inLanguage: "en-US",
    dateModified: tool.lastReviewed,
    publisher: { "@id": absoluteUrl("/#org") },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  const jsonLd = jsonLdPayload(
    breadcrumbJsonLd([
      { name: "Home", url: "/" },
      { name: "Free tools", url: "/tools" },
      { name: "Calculators", url: "/tools/calculators" },
      { name: categoryInfo.shortName, url: `/tools/calculators/${categoryInfo.slug}` },
      { name: tool.shortTitle, url: path },
    ]),
    webApplicationLd,
    faqJsonLd(tool.faq),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <PageHeader
        title={tool.h1}
        description={tool.description}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Free tools", href: "/tools" },
          { label: "Calculators", href: "/tools/calculators" },
          { label: categoryInfo.shortName, href: `/tools/calculators/${categoryInfo.slug}` },
          { label: tool.shortTitle },
        ]}
        eyebrow={`Free ${categoryInfo.shortName.toLowerCase()} calculator`}
      />

      <Container className="py-10 sm:py-12">
        <Runtime definition={{ id: tool.id, title: tool.title, inputs: tool.inputs, exampleValues: tool.exampleValues }} />
        <AdSlot position="calculator-after-tool" className="mt-8" />

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article className="min-w-0">
            <section aria-labelledby="formula-heading" className="rounded-2xl border border-line bg-ink-800/60 p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-accent/20 bg-white text-accent">
                  <FileText aria-hidden className="size-5" />
                </span>
                <div>
                  <h2 id="formula-heading" className="font-display text-2xl font-bold tracking-tight">
                    Formula
                  </h2>
                  <p className="mt-3 rounded-lg border border-line bg-white px-4 py-3 font-mono text-sm leading-relaxed text-fg">{tool.formula}</p>
                  <p className="mt-4 leading-relaxed text-muted">{tool.formulaExplanation}</p>
                </div>
              </div>
            </section>

            <section aria-labelledby="worked-example" className="mt-10">
              <h2 id="worked-example" className="font-display text-2xl font-bold tracking-tight">
                Worked example
              </h2>
              <div className="mt-4 rounded-2xl border border-line bg-white p-6">
                <h3 className="text-lg font-semibold text-fg">{tool.workedExample.title}</h3>
                <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-muted">
                  {tool.workedExample.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <p className="mt-5 rounded-lg border border-accent/20 bg-accent/5 p-4 font-semibold leading-relaxed text-fg">{tool.workedExample.result}</p>
              </div>
            </section>

            {tool.content.map((section) => (
              <section key={section.heading} aria-labelledby={section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="mt-10 border-t border-line pt-8">
                <h2 id={section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="font-display text-2xl font-bold tracking-tight">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 leading-relaxed text-muted">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 80)}>{paragraph}</p>
                  ))}
                  {section.list && (
                    <ul className="list-disc space-y-2 pl-5">
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}

            <section aria-labelledby="calculator-faq" className="mt-10 border-t border-line pt-8">
              <h2 id="calculator-faq" className="font-display text-2xl font-bold tracking-tight">
                Frequently asked questions
              </h2>
              <div className="mt-5 divide-y divide-line rounded-2xl border border-line bg-white">
                {tool.faq.map((item) => (
                  <details key={item.question} className="group px-5 py-4 open:bg-ink-800/40">
                    <summary className="cursor-pointer list-none font-semibold text-fg marker:hidden">
                      <span className="inline-flex w-full items-center justify-between gap-4">
                        {item.question}
                        <span aria-hidden className="text-xl leading-none text-accent transition group-open:rotate-45">+</span>
                      </span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-muted">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </article>

          <aside className="min-w-0 space-y-8 lg:sticky lg:top-24 lg:h-fit">
            <section aria-labelledby="related-calculators" className="rounded-2xl border border-line bg-white p-5">
              <h2 id="related-calculators" className="font-display text-xl font-bold tracking-tight">
                Related calculators
              </h2>
              <div className="mt-4 space-y-3">
                {related.map((item) => (
                  <Link key={item.id} href={calculatorUrl(item)} className="group flex items-center justify-between gap-3 rounded-lg border border-line px-4 py-3 transition hover:border-accent/50 hover:bg-accent/5">
                    <span>
                      <span className="block font-semibold text-fg group-hover:text-accent">{item.title}</span>
                      <span className="mt-0.5 block text-xs text-subtle">{calculatorCategories[item.category].shortName}</span>
                    </span>
                    <ArrowRight aria-hidden className="size-4 shrink-0 text-accent transition group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </section>

            <section aria-labelledby="related-reading" className="rounded-2xl border border-line bg-white p-5">
              <h2 id="related-reading" className="font-display text-xl font-bold tracking-tight">
                Related reading
              </h2>
              <div className="mt-4 space-y-4">
                {tool.relatedArticles.map((article) => (
                  <Link key={article.href} href={article.href} className="group block rounded-lg border border-line p-4 transition hover:border-accent/50 hover:bg-accent/5">
                    <span className="flex items-center gap-2 font-semibold text-fg group-hover:text-accent">
                      <BookOpenCheck aria-hidden className="size-4 text-accent" /> {article.label}
                    </span>
                    {article.description && <span className="mt-2 block text-sm leading-relaxed text-muted">{article.description}</span>}
                  </Link>
                ))}
              </div>
            </section>

            <section aria-labelledby="calculator-review" className="rounded-2xl border border-line bg-ink-800/60 p-5 text-sm leading-relaxed text-muted">
              <h2 id="calculator-review" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-fg">
                <CalendarDays aria-hidden className="size-4 text-accent" /> Review information
              </h2>
              <p className="mt-3">
                Last reviewed <time dateTime={tool.lastReviewed}>{formatReviewedDate(tool.lastReviewed)}</time>.
              </p>
              {tool.disclaimer && <p className="mt-3">{tool.disclaimer}</p>}
              {tool.rateVerification && (
                <div className="mt-4 rounded-lg border border-accent/20 bg-white p-3">
                  <h3 className="font-semibold text-fg">Rate verification</h3>
                  <p className="mt-1">
                    Checked <time dateTime={tool.rateVerification.verifiedAt}>{formatReviewedDate(tool.rateVerification.verifiedAt)}</time>. {tool.rateVerification.summary}
                  </p>
                </div>
              )}
              {tool.references && tool.references.length > 0 && (
                <div className="mt-4 border-t border-line pt-4">
                  <h3 className="font-semibold text-fg">References</h3>
                  <ul className="mt-2 space-y-2">
                    {tool.references.map((reference) => (
                      <li key={reference.href}>
                        <a href={reference.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-accent underline-offset-4 hover:underline">
                          {reference.label} <ExternalLink aria-hidden className="size-3.5" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
            <AdSlot position="calculator-sidebar" />
          </aside>
        </div>
      </Container>
    </>
  );
}
