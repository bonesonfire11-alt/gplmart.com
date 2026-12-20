import Link from "next/link";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { hasSnippetAccess } from "@/lib/access-gate";
import { ButtonLink } from "@/components/ui/button";

/** Gates the Liquid snippet library + packs behind the bundle purchase. */
export async function SnippetGate({ children }: { children: React.ReactNode }) {
  if (await hasSnippetAccess()) return <>{children}</>;
  return (
    <>
      <PageHeader
        title="Shopify Liquid library"
        description="Search, preview, copy and download Liquid snippets."
        crumbs={[{ label: "Resource hub", href: "/access" }, { label: "Liquid library" }]}
      />
      <Container className="py-16">
        <div className="mx-auto max-w-md rounded-2xl border border-line-strong bg-ink-900/70 p-8 text-center">
          <h2 className="font-display text-2xl font-semibold">This library is part of the Liquid bundle</h2>
          <p className="mt-2 text-sm text-muted">
            The complete Shopify Liquid code bundle - 200+ snippets &amp; sections, packs and install
            guides - is a one-time purchase. Sign in with the account you used at checkout.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3">
            <ButtonLink href="/products/shopify-liquid-code-bundle">View the bundle</ButtonLink>
            <Link href="/login?next=/access/liquid-library" className="text-sm text-accent underline">
              Sign in to your account
            </Link>
          </div>
        </div>
      </Container>
    </>
  );
}
