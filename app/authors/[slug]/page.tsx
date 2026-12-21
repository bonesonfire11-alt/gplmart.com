import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ArticleCard } from "@/components/articles/article-hub";
import { authors, getAuthor } from "@/lib/authors";
import { absoluteUrl } from "@/lib/site";
import { getArticles } from "@/lib/articles";
import { articleTypeLabels } from "@/lib/articles";
import { AuthorAvatar } from "@/components/articles/author-avatar";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return authors.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const author = authors.find((a) => a.slug === slug);
  if (!author) return {};
  return {
    title: `${author.name} - ${author.role}`,
    description: author.bio,
    alternates: { canonical: `/authors/${slug}` },
    openGraph: {
      type: "profile",
      title: `${author.name} - ${author.role} | GPLMart`,
      description: author.bio,
      images: [{ url: `/img/authors/${slug}.jpg`, width: 512, height: 512, alt: author.name }],
    },
  };
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!authors.some((a) => a.slug === slug)) notFound();
  const author = getAuthor(slug);
  const articles = getArticles().filter((a) => (a.author ?? "marcus-reed") === slug);
  const byType = new Map<string, number>();
  for (const a of articles) byType.set(a.type, (byType.get(a.type) ?? 0) + 1);

  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    jobTitle: author.role,
    description: author.bio,
    image: absoluteUrl(`/img/authors/${author.slug}.jpg`),
    url: absoluteUrl(`/authors/${author.slug}`),
    worksFor: { "@type": "Organization", name: "GPLMart", url: absoluteUrl("/") },
  };
  return (
    <Container className="py-10 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <nav className="text-xs font-semibold uppercase tracking-wider text-subtle">
        <Link href="/authors" className="transition hover:text-accent">Authors</Link>
        <span className="mx-2">/</span>
        <span className="text-muted">{author.name}</span>
      </nav>

      <header className="mt-6 flex flex-col gap-5 border-b border-line pb-8 sm:flex-row sm:items-center">
        <AuthorAvatar slug={author.slug} initials={author.initials} name={author.name} size={80} />
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">{author.role}</p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">{author.name}</h1>
          <p className="mt-1.5 text-xs font-semibold text-subtle">{author.credentials}</p>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">{author.bio}</p>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-subtle">
            {articles.length} article{articles.length === 1 ? "" : "s"} published
            {byType.size > 0 && (
              <span>
                {" "}&middot;{" "}
                {[...byType.entries()].map(([t, n]) => `${n} ${articleTypeLabels[t as keyof typeof articleTypeLabels] ?? t}${n === 1 ? "" : "s"}`).join(", ")}
              </span>
            )}
          </p>
        </div>
      </header>

      <div className="mt-10">
        {articles.length === 0 ? (
          <p className="text-sm text-muted">First articles are in the works - check back shortly.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <ArticleCard key={a.slug} a={a} />
            ))}
          </div>
        )}
      </div>
    </Container>
  );
}
