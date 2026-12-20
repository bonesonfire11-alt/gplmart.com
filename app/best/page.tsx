import Link from "next/link";
import { ArrowRight, Medal } from "lucide-react";
import { InfoPage, infoMetadata } from "@/components/ui/info-page";
import { Badge } from "@/components/ui/badge";
import { roundups } from "@/lib/roundups";
import { getTopic } from "@/lib/editorial";

export const metadata = infoMetadata(
  "Best Software Picks - Ranked Roundups for Indian Buyers",
  "Ranked roundups of the best software in every category - VPNs, AI tools, antivirus and more, tested and ranked for Indian users.",
  "/best",
);

export default function BestHub() {
  return (
    <InfoPage
      title="Best software, ranked"
      description="Ranked roundups across every category we cover - tested on Indian broadband, priced in rupees, no paid placements."
    >
      <div className="not-prose mt-6 grid gap-4">
        {roundups.map((r) => {
          const topic = getTopic(r.topic);
          return (
            <Link
              key={r.slug}
              href={`/best/${r.slug}`}
              className="group flex flex-col gap-2 rounded-2xl border border-line bg-ink-900/60 p-6 transition hover:border-accent/50"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge>{topic?.name ?? r.topic}</Badge>
                <span className="flex items-center gap-1 text-xs text-subtle">
                  <Medal aria-hidden className="size-3.5 text-accent" /> {r.picks.length} picks ranked
                </span>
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
