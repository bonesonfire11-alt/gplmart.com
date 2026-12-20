import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { hasAccess } from "@/lib/access-gate";
import { getUser } from "@/lib/auth";
import { PasswordForm } from "@/components/access/password-form";

export const dynamic = "force-dynamic";

export default async function AccessLayout({ children }: { children: ReactNode }) {
  // Signed-in customers reach the hub even without all-access - individual
  // product downloads are gated per-slug by the route handlers.
  if ((await hasAccess()) || (await getUser())) return <>{children}</>;
  return (
    <Container className="grid min-h-[60vh] place-items-center py-16">
      <div className="w-full max-w-md rounded-2xl border border-line-strong bg-ink-900/70 p-8 text-center shadow-card">
        <h1 className="font-display text-2xl font-semibold">Your downloads</h1>
        <p className="mt-2 text-sm text-muted">
          This area is for customers. Sign in to your account, or enter the password you
          received on WhatsApp after your payment.
        </p>
        <PasswordForm />
        <p className="mt-4 text-xs text-subtle">
          Have an account? <a href="/login?next=/access" className="text-accent hover:underline">Sign in</a> ·{" "}
          No password yet? Complete a purchase and your account is created automatically.
        </p>
      </div>
    </Container>
  );
}
