import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { ToolCard } from "@/components/tools/tool-card";
import { ToolsDirectory, type DirectoryTool } from "@/components/tools/tools-directory";
import { breadcrumbJsonLd, collectionJsonLd, jsonLdPayload } from "@/lib/seo";
import { activeCalculatorCategories, calculators, calculatorsByCategory, calculatorUrl, popularCalculators, recentlyAddedCalculators } from "@/lib/tools/registry";
import { calculatorCategories } from "@/lib/tools/taxonomy";

export const metadata: Metadata = {
  title: "Free Calculators",
  description: `Browse ${calculators.length} free GPLMart calculators for money, business, dates, math, projects, energy, solar and vehicles. Transparent formulas, examples and no signup.`,
  alternates: { canonical: "/tools/calculators" },
  openGraph: {
    type: "website",
    siteName: "GPLMart",
    title: "Free Calculators | GPLMart",
    description: "E-commerce, marketing, business, finance, math, project, energy, solar and vehicle calculators with formulas explained.",
    url: "/tools/calculators",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "GPLMart free calculators" }],
  },
};

export default function CalculatorsPage() {
  const categories = activeCalculatorCategories();
  const popular = popularCalculators().slice(0, 4);
  const recentlyAdded = recentlyAddedCalculators().slice(0, 4);
  const directoryTools: DirectoryTool[] = calculators.map((tool) => ({
    title: tool.title,
    href: calculatorUrl(tool),
    description: tool.description,
    icon: tool.icon,
    eyebrow: calculatorCategories[tool.category].shortName,
    group: "Calculators",
    category: calculatorCategories[tool.category].shortName,
    keywords: tool.keywords,
    addedAt: tool.addedAt,
    popular: tool.popular,
  }));
  const jsonLd = jsonLdPayload(
    breadcrumbJsonLd([
      { name: "Home", url: "/" },
      { name: "Free tools", url: "/tools" },
      { name: "Calculators", url: "/tools/calculators" },
    ]),
    collectionJsonLd(calculators.map((tool) => ({ name: tool.title, url: calculatorUrl(tool) }))),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <PageHeader
        title="Free Calculators"
        description="E-commerce, marketing, business, finance, project, energy, solar, vehicle and everyday math calculators. Every tool runs in your browser and shows the formula behind the answer."
        crumbs={[{ label: "Home", href: "/" }, { label: "Free tools", href: "/tools" }, { label: "Calculators" }]}
        eyebrow="Calculator directory"
      />
      <Container className="py-10 sm:py-12">
        <section aria-labelledby="popular-calculators">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Start here</p>
            <h2 id="popular-calculators" className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Popular calculators
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {popular.map((tool) => (
              <ToolCard
                key={tool.id}
                compact
                tool={{
                  title: tool.title,
                  href: calculatorUrl(tool),
                  description: tool.formulaExplanation,
                  icon: tool.icon,
                  eyebrow: calculatorCategories[tool.category].shortName,
                }}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="recent-calculators" className="mt-12 border-t border-line pt-10">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Recently added</p>
            <h2 id="recent-calculators" className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              New calculator releases
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recentlyAdded.map((tool) => (
              <ToolCard
                key={tool.id}
                compact
                tool={{
                  title: tool.title,
                  href: calculatorUrl(tool),
                  description: tool.description,
                  icon: tool.icon,
                  eyebrow: calculatorCategories[tool.category].shortName,
                }}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="calculator-categories" className="mt-12 border-t border-line pt-10">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Browse by category</p>
            <h2 id="calculator-categories" className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Choose a category
            </h2>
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
        </section>

        <section aria-labelledby="all-calculators" className="mt-12 border-t border-line pt-10">
          <div className="mb-7 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Full directory</p>
            <h2 id="all-calculators" className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Search all {calculators.length} calculators
            </h2>
            <p className="mt-3 leading-relaxed text-muted">
              Search by tool name, use case, formula term or category, then narrow the directory without creating indexable filtered URLs.
            </p>
          </div>
          <ToolsDirectory tools={directoryTools} />
        </section>
      </Container>
    </>
  );
}
