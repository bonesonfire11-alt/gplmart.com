import Link from "next/link";
import { Container } from "@/components/ui/container";
import { authors } from "@/lib/authors";
import { getArticles } from "@/lib/articles";
import { infoMetadata } from "@/components/ui/info-page";
import { AuthorAvatar } from "@/components/articles/author-avatar";

export const metadata = infoMetadata(
  "Our Authors - The GPLMart Editorial Team",
  "Meet the writers behind GPLMart's software reviews, comparisons, open-source coverage and guides.",
  "/authors",
);

export const dynamic = "force-dynamic";

export default function AuthorsIndex() {
  const articles = getArticles();
  return (
    <Container className="py-10 sm:py-14">
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">The masthead</p>
      <h1 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">Our authors</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">
        Every article on GPLMart is written and signed by a human editor who uses the software they cover.
        Read about <Link href="/how-we-test" className="font-semibold text-fg underline decoration-line underline-offset-4 transition hover:text-accent">how we test</Link>.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {authors.map((author) => {
          const count = articles.filter((a) => (a.author ?? "marcus-reed") === author.slug).length;
          return (
            <Link
              key={author.slug}
              href={`/authors/${author.slug}`}
              className="group flex gap-5 rounded-lg border border-line bg-white p-6 transition hover:border-accent/60"
            >
              <AuthorAvatar slug={author.slug} initials={author.initials} name={author.name} size={64} />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">{author.role}</p>
                <h2 className="mt-1 font-display text-xl font-bold tracking-tight transition group-hover:text-accent">
                  {author.name}
                </h2>
                <p className="mt-1 text-xs text-subtle">{author.credentials}</p>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{author.bio}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-subtle">
                  {count} article{count === 1 ? "" : "s"}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </Container>
  );
}
