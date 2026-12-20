import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { InfoPage, infoMetadata } from "@/components/ui/info-page";
import { Badge } from "@/components/ui/badge";
import { reviews } from "@/lib/reviews";
import { getTopic } from "@/lib/editorial";

export const metadata = infoMetadata(
  "Software Reviews - In-Depth, Tested, Written for India",
  "In-depth software reviews tested on Indian broadband and real workflows - VPNs, AI tools, editors, antivirus and productivity software.",
  "/reviews",
);

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          aria-hidden
          className={`size-3.5 ${i <= Math.round(rating) ? "fill-accent text-accent" : "text-line-strong"}`}
        />
      ))}
    </span>
  );
}

export default function ReviewsHub() {
  return (
    <InfoPage
      title="Software reviews"
      description="In-depth reviews from real testing on Indian broadband and real workflows. No sponsored scores, no vendor review copies of our opinions."
    >
      <div className="not-prose mt-6 grid gap-4">
        {reviews.map((r) => {
          const topic = getTopic(r.topic);
          return (
            <Link
              key={r.slug}
              href={`/reviews/${r.slug}`}
              className="group flex flex-col gap-2 rounded-2xl border border-line bg-ink-900/60 p-6 transition hover:border-accent/50"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge>{topic?.name ?? r.topic}</Badge>
                <Stars rating={r.rating} />
                <span className="text-xs text-subtle">
                  {new Date(`${r.date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                  {" "}&middot; {r.readMin} min read
                </span>
              </div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-semibold transition group-hover:text-accent">{r.title}</h2>
                  <p className="mt-1 text-sm text-muted">{r.excerpt}</p>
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
