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

function splitContiguousByWeight<T>(items: T[], weight: (item: T) => number): T[][] {
  if (items.length < 2) return [items];
  const weights = items.map(weight);
  const total = weights.reduce((sum, value) => sum + value, 0);
  let bestIndex = Math.ceil(items.length / 2);
  let bestDifference = Number.POSITIVE_INFINITY;
  let leftTotal = 0;
  for (let index = 1; index < items.length; index++) {
    leftTotal += weights[index - 1] ?? 0;
    const difference = Math.abs(total - leftTotal * 2);
    if (difference < bestDifference) {
      bestDifference = difference;
      bestIndex = index;
    }
  }
  return [items.slice(0, bestIndex), items.slice(bestIndex)];
}

export default async function CalculatorPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  const tool = getCalculator(category, slug);
  if (!tool) notFound();
  const categoryInfo = calculatorCategories[tool.category];
  const path = calculatorUrl(tool);
  const related = relatedCalculators(tool);
  const Runtime = calculatorRuntimes[tool.id];
  const contentColumns = splitContiguousByWeight(tool.content, (section) => section.heading.length + section.paragraphs.join(" ").length + (section.list?.join(" ").length ?? 0));
  const faqColumns = splitContiguousByWeight(tool.faq, (item) => item.question.length + item.answer.length);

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

      <Container className="py-6 sm:py-12">
        <Runtime definition={{ id: tool.id, title: tool.title, inputs: tool.inputs, exampleValues: tool.exampleValues }} />
        <AdSlot position="calculator-after-tool" className="mt-8" />

        <div className="mt-12 space-y-12">
          <div className="space-y-6">
            <section aria-labelledby="formula-heading" className="min-w-0 rounded-2xl border border-line bg-ink-800/60 p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-accent/20 bg-white text-accent">
                  <FileText aria-hidden className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 id="formula-heading" className="font-display text-2xl font-bold tracking-tight">
                    Formula
                  </h2>
                  <div className="mt-3 grid gap-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center">
                    <p className="rounded-lg border border-line bg-white px-4 py-3 font-mono text-sm leading-relaxed text-fg">{tool.formula}</p>
                    <p className="leading-relaxed text-muted">{tool.formulaExplanation}</p>
                  </div>
                </div>
              </div>
            </section>

            <section aria-labelledby="worked-example" className="min-w-0">
              <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
                <h2 id="worked-example" className="font-display text-2xl font-bold tracking-tight">
                  Worked example
                </h2>
                <h3 className="mt-2 text-lg font-semibold text-fg">{tool.workedExample.title}</h3>
                <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)] lg:items-center">
                  <ol className="grid list-decimal gap-x-6 gap-y-2 pl-5 leading-relaxed text-muted sm:grid-cols-2">
                    {tool.workedExample.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                  <p className="rounded-lg border border-accent/20 bg-accent/5 p-4 font-semibold leading-relaxed text-fg">{tool.workedExample.result}</p>
                </div>
              </div>
            </section>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-2">
            {contentColumns.filter((column) => column.length > 0).map((column, columnIndex) => (
              <div key={`content-column-${columnIndex}`} className="space-y-6">
                {column.map((section) => (
                  <section key={section.heading} aria-labelledby={section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="min-w-0 rounded-2xl border border-line bg-white p-6 shadow-sm">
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
              </div>
            ))}
          </div>

          <section aria-labelledby="calculator-faq" className="border-t border-line pt-10">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Questions</p>
                <h2 id="calculator-faq" className="mt-1 font-display text-2xl font-bold tracking-tight">
                  Frequently asked questions
                </h2>
              </div>
            </div>
            <div className="mt-5 grid items-start gap-3 lg:grid-cols-2">
              {faqColumns.filter((column) => column.length > 0).map((column, columnIndex) => (
                <div key={`faq-column-${columnIndex}`} className="space-y-3">
                  {column.map((item) => (
                    <details key={item.question} className="group rounded-xl border border-line bg-white px-5 py-4 shadow-sm open:bg-ink-800/40">
                      <summary className="flex min-h-11 cursor-pointer list-none items-center font-semibold text-fg marker:hidden">
                        <span className="inline-flex w-full items-center justify-between gap-4">
                          {item.question}
                          <span aria-hidden className="text-xl leading-none text-accent transition group-open:rotate-45">+</span>
                        </span>
                      </summary>
                      <p className="mt-3 leading-relaxed text-muted">{item.answer}</p>
                    </details>
                  ))}
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="related-calculators" className="border-t border-line pt-10">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Next steps</p>
                <h2 id="related-calculators" className="mt-1 font-display text-2xl font-bold tracking-tight">
                  Related calculators
                </h2>
              </div>
              <Link href="/tools/calculators" className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-accent transition hover:text-accent-strong">
                All calculators <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
              {related.map((item) => (
                <Link key={item.id} href={calculatorUrl(item)} className="group flex min-h-28 flex-col justify-between rounded-xl border border-line bg-white p-4 shadow-sm transition hover:border-accent/50 hover:bg-accent/5">
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-subtle">{calculatorCategories[item.category].shortName}</span>
                    <span className="mt-1.5 block font-semibold leading-snug text-fg group-hover:text-accent">{item.title}</span>
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                    Open <ArrowRight aria-hidden className="size-4 transition group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section aria-labelledby="related-reading" className="border-t border-line pt-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Learn more</p>
            <h2 id="related-reading" className="mt-1 font-display text-2xl font-bold tracking-tight">
              Related reading
            </h2>
            <div className="mt-5 grid gap-3 md:grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
              {tool.relatedArticles.map((article) => (
                <Link key={article.href} href={article.href} className="group rounded-xl border border-line bg-white p-4 shadow-sm transition hover:border-accent/50 hover:bg-accent/5">
                  <span className="flex items-center gap-2 font-semibold leading-snug text-fg group-hover:text-accent">
                    <BookOpenCheck aria-hidden className="size-4 shrink-0 text-accent" /> {article.label}
                  </span>
                  {article.description && <span className="mt-2 block text-sm leading-relaxed text-muted">{article.description}</span>}
                </Link>
              ))}
            </div>
          </section>

          <section aria-labelledby="calculator-review" className="rounded-2xl border border-line bg-ink-800/60 p-5 text-sm leading-relaxed text-muted sm:p-6">
            <h2 id="calculator-review" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-fg">
              <CalendarDays aria-hidden className="size-4 text-accent" /> Review information
            </h2>
            <div className="mt-5 flex flex-wrap gap-4">
              <div className="min-w-56 flex-1 rounded-xl border border-line bg-white p-4">
                <h3 className="font-semibold text-fg">Editorial review</h3>
                <p className="mt-2">
                  Last reviewed <time dateTime={tool.lastReviewed}>{formatReviewedDate(tool.lastReviewed)}</time>.
                </p>
                {tool.disclaimer && <p className="mt-3">{tool.disclaimer}</p>}
              </div>
              {tool.rateVerification && (
                <div className="min-w-56 flex-1 rounded-xl border border-accent/20 bg-white p-4">
                  <h3 className="font-semibold text-fg">Rate verification</h3>
                  <p className="mt-2">
                    Checked <time dateTime={tool.rateVerification.verifiedAt}>{formatReviewedDate(tool.rateVerification.verifiedAt)}</time>. {tool.rateVerification.summary}
                  </p>
                </div>
              )}
              {tool.references && tool.references.length > 0 && (
                <div className="min-w-56 flex-1 rounded-xl border border-line bg-white p-4">
                  <h3 className="font-semibold text-fg">References</h3>
                  <ul className="mt-2 space-y-2">
                    {tool.references.map((reference) => (
                      <li key={reference.href}>
                        <a href={reference.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-1.5 -my-1.5 font-medium text-accent underline-offset-4 hover:underline">
                          {reference.label} <ExternalLink aria-hidden className="size-3.5" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
          <AdSlot position="calculator-sidebar" />
        </div>
      </Container>
    </>
  );
}
