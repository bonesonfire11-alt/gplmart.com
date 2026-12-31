import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { ToolsDirectory, type DirectoryTool } from "@/components/tools/tools-directory";
import { breadcrumbJsonLd, collectionJsonLd, jsonLdPayload } from "@/lib/seo";
import { activeCalculatorCategories, calculatorsByCategory, calculatorUrl } from "@/lib/tools/registry";
import { calculatorCategories, isCalculatorCategory } from "@/lib/tools/taxonomy";

export const dynamicParams = false;

export function generateStaticParams() {
  return activeCalculatorCategories().map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category: categoryParam } = await params;
  if (!isCalculatorCategory(categoryParam) || calculatorsByCategory(categoryParam).length === 0) return {};
  const category = calculatorCategories[categoryParam];
  return {
    title: category.name,
    description: `${category.description} Free browser-based calculators with tested formulas, examples and clear explanations.`,
    alternates: { canonical: `/tools/calculators/${category.slug}` },
    openGraph: {
      type: "website",
      siteName: "GPLMart",
      title: `${category.name} | GPLMart`,
      description: category.description,
      url: `/tools/calculators/${category.slug}`,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `GPLMart ${category.name}` }],
    },
  };
}

export default async function CalculatorCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: categoryParam } = await params;
  if (!isCalculatorCategory(categoryParam)) notFound();
  const category = calculatorCategories[categoryParam];
  const tools = calculatorsByCategory(category.slug);
  if (tools.length === 0) notFound();

  const jsonLd = jsonLdPayload(
    breadcrumbJsonLd([
      { name: "Home", url: "/" },
      { name: "Free tools", url: "/tools" },
      { name: "Calculators", url: "/tools/calculators" },
      { name: category.shortName, url: `/tools/calculators/${category.slug}` },
    ]),
    collectionJsonLd(tools.map((tool) => ({ name: tool.title, url: calculatorUrl(tool) }))),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <PageHeader
        title={category.name}
        description={category.description}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Free tools", href: "/tools" },
          { label: "Calculators", href: "/tools/calculators" },
          { label: category.shortName },
        ]}
        eyebrow="Free calculators"
      />
      <Container className="py-10 sm:py-12">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            {tools.length} working tool{tools.length === 1 ? "" : "s"} in this category
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Every calculator below is functional, client-side and supported by a plain-language explanation of the formula, assumptions and edge cases.
          </p>
        </div>
        <nav aria-label="Calculator categories" className="mt-6 flex flex-wrap gap-2">
          <Link href="/tools/calculators#all-calculators" className="inline-flex min-h-9 items-center rounded-full border border-line-strong bg-white px-3 py-1.5 text-sm font-semibold text-muted transition hover:border-accent/40 hover:text-fg">
            Search all
          </Link>
          {activeCalculatorCategories().map((item) => (
            <Link
              key={item.slug}
              href={`/tools/calculators/${item.slug}`}
              aria-current={item.slug === category.slug ? "page" : undefined}
              className={`inline-flex min-h-9 items-center rounded-full border px-3 py-1.5 text-sm font-semibold transition ${item.slug === category.slug ? "border-accent bg-accent text-white" : "border-line-strong bg-white text-muted hover:border-accent/40 hover:text-fg"}`}
            >
              {item.shortName}
            </Link>
          ))}
        </nav>
        <div className="mt-8">
          <ToolsDirectory
            showCategoryFilter={false}
            tools={tools.map(
              (tool): DirectoryTool => ({
                title: tool.title,
                href: calculatorUrl(tool),
                description: tool.description,
                icon: tool.icon,
                eyebrow: category.shortName,
                group: category.shortName,
                category: category.slug,
                keywords: tool.keywords,
                addedAt: tool.addedAt,
                popular: tool.popular,
              }),
            )}
          />
        </div>
        {category.guidance && (
          <section aria-labelledby="category-guidance" className="mt-12 max-w-3xl border-t border-line pt-8">
            <h2 id="category-guidance" className="font-display text-2xl font-bold tracking-tight">
              How to use these calculators well
            </h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted">
              {category.guidance.map((paragraph) => (
                <p key={paragraph.slice(0, 80)}>{paragraph}</p>
              ))}
            </div>
          </section>
        )}
      </Container>
    </>
  );
}
