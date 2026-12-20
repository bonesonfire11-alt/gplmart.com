import Link from "next/link";
import { ArrowRight, Scale } from "lucide-react";
import { InfoPage, infoMetadata } from "@/components/ui/info-page";
import { Badge } from "@/components/ui/badge";
import { comparisons, comparisonProducts } from "@/lib/compare";

export const metadata = infoMetadata(
  "Software Comparisons - Honest Head-to-Head Reviews for India",
  "Honest software comparisons written for Indian buyers - VPNs, editors, Office, antivirus and AI tools compared on real usage, real prices in rupees.",
  "/compare",
);

export default function CompareHub() {
  return (
    <InfoPage
      title="Software comparisons"
      description="Honest head-to-head comparisons written for Indian buyers - real usage, real prices in rupees, no sponsored rankings."
    >
      <div className="not-prose mt-6 grid gap-4">
        {comparisons.map((c) => {
          const { a, b } = comparisonProducts(c);
          return (
            <Link
              key={c.slug}
              href={`/compare/${c.slug}`}
              className="group flex flex-col gap-2 rounded-2xl border border-line bg-ink-900/60 p-6 transition hover:border-accent/50"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge>Comparison</Badge>
                <span className="text-xs text-subtle">
                  {new Date(`${c.date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                  {" "}&middot; {c.readMin} min read
                </span>
              </div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-semibold transition group-hover:text-accent">{c.title}</h2>
                  <p className="mt-1 text-sm text-muted">{c.excerpt}</p>
                  {a && b && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-subtle">
                      <Scale aria-hidden className="size-3.5 text-accent" /> {a.name} vs {b.name}
                    </p>
                  )}
                </div>
                <ArrowRight aria-hidden className="mt-1 size-5 shrink-0 text-subtle transition group-hover:translate-x-1 group-hover:text-accent" />
              </div>
            </Link>
          );
        })}
      </div>
    </InfoPage>
  );
}
