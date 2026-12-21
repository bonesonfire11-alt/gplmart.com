import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { isSupabaseConfigured } from "@/lib/env";
import { createServiceClient } from "@/lib/supabase/admin";

export const metadata: Metadata = {
  title: "Unsubscribe",
  robots: { index: false },
};

export const dynamic = "force-dynamic";

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<{ email?: string }> }) {
  const { email } = await searchParams;
  const clean = typeof email === "string" ? email.trim().toLowerCase() : "";
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean) && clean.length <= 200;

  let state: "done" | "invalid" | "error" = "invalid";
  if (valid && isSupabaseConfigured()) {
    try {
      const db = createServiceClient();
      const { error } = await db.from("leads").delete().eq("email", clean);
      state = error ? "error" : "done";
    } catch {
      state = "error";
    }
  }

  return (
    <Container className="py-16 sm:py-24">
      <div className="mx-auto max-w-md text-center">
        {state === "done" ? (
          <>
            <h1 className="font-display text-3xl font-bold tracking-tight">You&apos;re unsubscribed</h1>
            <p className="mt-4 leading-relaxed text-muted">
              {clean} has been removed from the digest list. No hard feelings - the articles stay free
              on the site either way.
            </p>
          </>
        ) : (
          <>
            <h1 className="font-display text-3xl font-bold tracking-tight">Something went wrong</h1>
            <p className="mt-4 leading-relaxed text-muted">
              {state === "invalid"
                ? "That unsubscribe link looks incomplete - use the exact link from the email."
                : "We could not process that right now - try again in a moment, or contact us."}
            </p>
          </>
        )}
        <Link href="/" className="mt-8 inline-block font-semibold text-accent underline">
          Back to GPLMart
        </Link>
      </div>
    </Container>
  );
}
