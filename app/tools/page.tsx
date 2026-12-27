import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { ToolCard } from "@/components/tools/tool-card";
import { ToolsDirectory, type DirectoryTool } from "@/components/tools/tools-directory";
import { breadcrumbJsonLd, collectionJsonLd, jsonLdPayload } from "@/lib/seo";
import { activeCalculatorCategories, calculators, calculatorUrl, legacyTools, popularCalculators } from "@/lib/tools/registry";
import { calculatorCategories } from "@/lib/tools/taxonomy";

export const metadata: Metadata = {
  title: "Free Online Tools",
  description:
    "Free calculators and practical web tools from GPLMart: ecommerce, marketing, business, finance, math and utility tools with transparent formulas.",
  alternates: { canonical: "/tools" },
  openGraph: {
    type: "website",
    siteName: "GPLMart",
    title: "Free Online Tools | GPLMart",
    description: "Accurate free calculators and practical tools with the formulas explained.",
    url: "/tools",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "GPLMart free online tools" }],
  },
  twitter: { card: "summary_large_image", title: "Free Online Tools | GPLMart", description: "Accurate free calculators and practical tools with the formulas explained." },
};

export default function ToolsPage() {
  const calculatorCards: DirectoryTool[] = calculators.map((tool) => ({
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
  const utilityCards: DirectoryTool[] = legacyTools.map((tool) => ({
    ...tool,
    eyebrow: "Utility",
    group: "Utilities",
    category: "Utilities",
    keywords: [tool.title],
  }));
  const allTools = [...calculatorCards, ...utilityCards];
  const categories = activeCalculatorCategories();
  const popular = popularCalculators().slice(0, 4);
  const recentlyAdded = calculators
    .filter((tool) => tool.addedAt)
    .sort((a, b) => (b.addedAt || "").localeCompare(a.addedAt || ""))
    .slice(0, 4);
  const jsonLd = jsonLdPayload(
    breadcrumbJsonLd([
      { name: "Home", url: "/" },
      { name: "Free tools", url: "/tools" },
    ]),
    collectionJsonLd(allTools.map((tool) => ({ name: tool.title, url: tool.href }))),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <PageHeader
        title="Free Online Tools"
        description="Fast, accurate calculators and practical utilities with the formulas shown. No signup, no download and no calculator inputs sent to a server."
        crumbs={[{ label: "Home", href: "/" }, { label: "Free tools" }]}
        eyebrow="GPLMart tools"
      />

      <Container className="py-10 sm:py-12">
        <section aria-labelledby="popular-tools">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Most useful right now</p>
              <h2 id="popular-tools" className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Popular calculators
              </h2>
            </div>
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

        <section aria-labelledby="recent-tools" className="mt-14 border-t border-line pt-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">New in the directory</p>
              <h2 id="recent-tools" className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Recently added calculators
              </h2>
            </div>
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

        <section aria-labelledby="tool-categories" className="mt-14 border-t border-line pt-10">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Browse by need</p>
            <h2 id="tool-categories" className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Calculator categories
            </h2>
            <p className="mt-3 leading-relaxed text-muted">
              The directory is intentionally selective. Categories appear only when they contain working tools and useful explanatory content; empty placeholders are never published just to target search queries.
            </p>
          </div>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <ToolCard
                key={category.slug}
                tool={{
                  title: category.name,
                  href: `/tools/calculators/${category.slug}`,
                  description: category.description,
                  icon: category.icon,
                  eyebrow: `${calculators.filter((tool) => tool.category === category.slug).length} tool${calculators.filter((tool) => tool.category === category.slug).length === 1 ? "" : "s"}`,
                }}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="all-tools" className="mt-14 border-t border-line pt-10">
          <div className="mb-7 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Directory</p>
            <h2 id="all-tools" className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              All free tools
            </h2>
            <p className="mt-3 leading-relaxed text-muted">
              Search the full directory, including the newer calculator collection and GPLMart&apos;s existing utilities. Each result opens a dedicated page with a permanent clean URL.
            </p>
          </div>
          <ToolsDirectory tools={allTools} />
        </section>
      </Container>
    </>
  );
}
