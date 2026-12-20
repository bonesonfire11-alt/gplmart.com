import type { Metadata } from "next";
import Link from "next/link";
import { Download, FileText, ShoppingBag } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { getCatalog } from "@/lib/products";
import { hasAccess } from "@/lib/access-gate";
import { getProductEntitlements, getUser } from "@/lib/auth";

export const metadata: Metadata = { title: "My products", robots: { index: false } };

const kindLabel: Record<string, string> = {
  "html-template": "HTML template",
  "php-script": "PHP script",
  ebook: "Ebook",
  "skill-pack": "AI skill pack",
  "spreadsheet-pack": "Spreadsheet system",
  "swipe-file": "Swipe file",
  "template-pack": "Template pack",
  "planner-pack": "Printable planner",
  bundle: "Mega bundle",
};

export default async function MemberProductsPage() {
  const { items } = getCatalog();
  const [allAccess, user] = await Promise.all([hasAccess(), getUser()]);
  const owned = user ? new Set(await getProductEntitlements(user.id)) : new Set<string>();
  const isOwned = (slug: string) => allAccess || owned.has(slug);
  const ownedCount = items.filter((p) => isOwned(p.slug)).length;

  return (
    <>
      <PageHeader
        title="Digital products"
        description={
          ownedCount > 0
            ? `${ownedCount} product${ownedCount === 1 ? "" : "s"} in your account - downloads are instant.`
            : "Products you purchase appear here for instant download. Sign in with the account used at checkout."
        }
        crumbs={[{ label: "Resource hub", href: "/access" }, { label: "Products" }]}
      />
      <Container className="py-10">
        {items.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line-strong px-6 py-14 text-center text-sm text-muted">
            New products are added regularly - check back soon.
          </p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => {
              const ownedItem = isOwned(p.slug);
              return (
                <li key={p.slug} className="flex flex-col rounded-2xl border border-line bg-ink-900/60 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge>{kindLabel[p.category] ?? p.category}</Badge>
                    <span className="font-mono text-xs text-subtle">v{p.version}</span>
                  </div>
                  <h2 className="mt-3 font-display text-base font-semibold">{p.title}</h2>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted">{p.short ?? p.description}</p>
                  <p className="mt-3 text-xs text-subtle">
                    {p.files.length} file{p.files.length === 1 ? "" : "s"} - {p.license}
                  </p>
                  <div className="mt-4">
                    {ownedItem ? (
                      <div className="flex gap-2">
                        {p.category === "ebook" && p.files.includes("book.pdf") ? (
                          <>
                            <a
                              href={`/access/products/${p.slug}/download?file=book.pdf`}
                              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                            >
                              <FileText aria-hidden className="size-4" /> Download PDF
                            </a>
                            <a
                              href={`/access/products/${p.slug}/download`}
                              className="inline-flex items-center justify-center gap-2 rounded-lg border border-line-strong px-4 py-2.5 text-sm font-medium text-muted transition hover:border-accent/50 hover:text-accent"
                            >
                              <Download aria-hidden className="size-4" /> Zip
                            </a>
                          </>
                        ) : (
                          <a
                            href={`/access/products/${p.slug}/download`}
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                          >
                            <Download aria-hidden className="size-4" /> Download
                          </a>
                        )}
                      </div>
                    ) : (
                      <ButtonLink href={`/products/${p.slug}`} variant="secondary" className="w-full">
                        <ShoppingBag aria-hidden className="size-4" /> View product
                      </ButtonLink>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        {!allAccess && ownedCount === 0 && (
          <p className="mt-8 rounded-xl border border-line bg-ink-950/60 px-5 py-4 text-sm text-muted">
            Bought something already? Sign in with the email used at checkout - your downloads appear
            here automatically.{" "}
            <Link href="/login?next=/access/products" className="text-accent underline">Sign in</Link>
          </p>
        )}
      </Container>
    </>
  );
}
