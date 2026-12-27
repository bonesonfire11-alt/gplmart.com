import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { ToolCard } from "@/components/tools/tool-card";
import { breadcrumbJsonLd, collectionJsonLd, jsonLdPayload } from "@/lib/seo";
import { activeCalculatorCategories, calculatorsByCategory } from "@/lib/tools/registry";

export const metadata: Metadata = {
  title: "Free Calculators",
  description:
    "Browse GPLMart's free calculator categories for business, e-commerce, marketing, finance and everyday math. Accurate formulas, examples and no signup.",
  alternates: { canonical: "/tools/calculators" },
  openGraph: {
    type: "website",
    siteName: "GPLMart",
    title: "Free Calculators | GPLMart",
    description: "Business, e-commerce, marketing, finance and math calculators with formulas explained.",
    url: "/tools/calculators",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "GPLMart free calculators" }],
  },
};

export default function CalculatorsPage() {
  const categories = activeCalculatorCategories();
  const jsonLd = jsonLdPayload(
    breadcrumbJsonLd([
      { name: "Home", url: "/" },
      { name: "Free tools", url: "/tools" },
      { name: "Calculators", url: "/tools/calculators" },
    ]),
    collectionJsonLd(categories.map((category) => ({ name: category.name, url: `/tools/calculators/${category.slug}` }))),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <PageHeader
        title="Free Calculators"
        description="Business, e-commerce, marketing, finance and everyday math calculators. Every tool runs in your browser and shows the formula behind the answer."
        crumbs={[{ label: "Home", href: "/" }, { label: "Free tools", href: "/tools" }, { label: "Calculators" }]}
        eyebrow="Calculator directory"
      />
      <Container className="py-10 sm:py-12">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Choose a category</h2>
          <p className="mt-3 leading-relaxed text-muted">
            GPLMart publishes calculators only when the math is tested and the page can explain the result in plain language. More categories are reserved in the architecture, but they stay hidden until they contain real working tools.
          </p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const count = calculatorsByCategory(category.slug).length;
            return (
              <ToolCard
                key={category.slug}
                tool={{
                  title: category.name,
                  href: `/tools/calculators/${category.slug}`,
                  description: category.description,
                  icon: category.icon,
                  eyebrow: `${count} tool${count === 1 ? "" : "s"}`,
                }}
              />
            );
          })}
        </div>
      </Container>
    </>
  );
}
