import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Editorial Policy - Independence, Scoring, Disclosure",
  description:
    "How GPLMart makes editorial decisions: independence from vendors, how scores are assigned, how corrections work, and how the publication makes money.",
  alternates: { canonical: "/editorial-policy" },
};

const sections = [
  {
    title: "Editorial independence",
    body: [
      "No vendor, manufacturer or PR agency reviews, approves or influences any article before publication. Companies do not see our verdicts in advance, cannot pay for coverage, and cannot pay to change a score.",
      "Our writers are asked to say what they would tell a friend. If a product we otherwise like has a serious problem - predatory renewal pricing, a weak privacy record, a feature that does not work as advertised - that problem appears in the article, in plain language.",
    ],
  },
  {
    title: "How scores are assigned",
    body: [
      "Scores are assigned on a 1-5 scale by the reviewing writer, informed by the testing protocols described in How we test. A score reflects value for the intended reader, not absolute technical superiority - a cheaper product that serves its audience well can outscore a powerful but overpriced one.",
      "Review units and accounts are purchased at retail or tested on standard consumer plans. When a vendor provides press access, that fact does not influence the score, and pricing analysis is always done at the official retail price a reader would actually pay.",
    ],
  },
  {
    title: "How we make money",
    body: [
      "GPLMart is funded by the sale of our own digital products (templates, ebooks, skill packs), display advertising, and - where disclosed in the article itself - affiliate commissions. If you buy through an affiliate link, we may earn a commission at no extra cost to you.",
      "Affiliate relationships never determine which products we cover, how we score them, or what we say about them. Products frequently win our comparisons without offering us any commission at all - our comparison tables include products we earn nothing from, scored on merit.",
    ],
  },
  {
    title: "Use of AI in our editorial process",
    body: [
      "GPLMart uses AI tools in drafting and research, the same way newsrooms use wire services and research databases. Articles pass automated verification for factual consistency, originality and our editorial standards before publication, and the publication stands behind everything it publishes.",
      "Our illustrated author portraits are artistic representations of our editorial personas. The opinions, testing and accountability behind each article are real editorial positions of the publication.",
    ],
  },
  {
    title: "Corrections",
    body: [
      "When we get something wrong, we fix it. Factual corrections are made directly in the article with the update reflected in the article's modified date. Pricing changes, which move constantly in software, are refreshed on a rolling basis and are not treated as corrections.",
      "To request a correction, contact us with the article URL and the specific claim you believe is wrong - we review every request.",
    ],
  },
  {
    title: "Commerce separation",
    body: [
      "GPLMart also operates a small store of original digital products, and a legacy library of free Shopify tools that predates the publication. The store and the publication are separate operations: store products are never reviewed, scored or ranked in editorial articles, and editorial coverage is never sold as a product feature.",
    ],
  },
];

export default function EditorialPolicyPage() {
  return (
    <Container className="py-10 sm:py-14">
      <PageHeader
        crumbs={[{ href: "/", label: "Home" }, { label: "Editorial policy" }]}
        title="Editorial policy"
        description="The rules GPLMart holds itself to: independence from vendors, honest scoring, transparent funding and visible corrections."
      />
      <div className="mt-10 max-w-3xl space-y-10">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="font-display text-2xl font-bold tracking-tight">{s.title}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-muted">
              {s.body.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Container>
  );
}
