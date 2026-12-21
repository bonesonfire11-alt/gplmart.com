import Link from "next/link";
import { InfoPage, infoMetadata } from "@/components/ui/info-page";
import { topics } from "@/lib/editorial";
import { articlesByTopic } from "@/lib/articles";

export const metadata = infoMetadata(
  "Topics - Software & Tech Categories We Cover",
  "Browse reviews, comparisons, guides and analysis by category - AI tools, AI video, hosting, VPN, security, streaming and more.",
  "/topics",
);

export default function TopicsHub() {
  return (
    <InfoPage
      title="What we cover"
      description="Every category of software and tech we test - pick a topic for guides, reviews, comparisons and ranked roundups."
    >
      <div className="not-prose mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((t) => {
          const count = articlesByTopic(t.slug).length;
          return (
            <Link
              key={t.slug}
              href={`/topics/${t.slug}`}
              className="group relative overflow-hidden rounded-xl p-5 text-white transition hover:shadow-card"
              style={{ background: `linear-gradient(135deg, ${t.color} 0%, ${t.color}dd 100%)` }}
            >
              <span className="pointer-events-none absolute -right-6 -top-10 size-32 rounded-full bg-white/10" />
              <span className="pointer-events-none absolute -bottom-12 -left-4 size-28 rounded-full bg-black/10" />
              <h2 className="relative font-display text-lg font-bold leading-snug">{t.name}</h2>
              <p className="relative mt-1.5 text-sm leading-relaxed text-white/85 line-clamp-2">{t.description}</p>
              <p className="relative mt-3 text-xs font-bold uppercase tracking-wider text-white/70 transition group-hover:text-white">
                {count > 0 ? `${count} article${count === 1 ? "" : "s"}` : "Coming soon"} <span className="inline-block transition-transform group-hover:translate-x-0.5">&rarr;</span>
              </p>
            </Link>
          );
        })}
      </div>
    </InfoPage>
  );
}
