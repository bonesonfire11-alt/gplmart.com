import type { Metadata } from "next";
import { CheckCircle2, Clock, MessageCircle, XCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { StatusPoller } from "@/components/checkout/status-poller";
import { StripeVerifier } from "@/components/checkout/stripe-verifier";
import { isSupabaseConfigured, whatsappNumber } from "@/lib/env";
import { createServiceClient } from "@/lib/supabase/admin";

export const metadata: Metadata = { title: "Payment status", robots: { index: false } };

export default async function PaymentSuccessPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const orderId = (await searchParams).order ?? "";
  const valid = /^[A-Za-z0-9_-]{5,100}$/.test(orderId);
  const { data: order } = valid && isSupabaseConfigured()
    ? await createServiceClient().from("orders").select("status, plan").eq("razorpay_order_id", orderId).maybeSingle()
    : { data: null };
  const status = order?.status ?? "unknown";

  const wa = whatsappNumber();
  const waUrl = wa
    ? `https://wa.me/${wa}?text=${encodeURIComponent(`Hi! I just completed my GPLMart payment. Order: ${orderId}. Please confirm my purchase.`)}`
    : "";
  const supportHref = waUrl || "/contact";
  const supportLabel = waUrl ? "WhatsApp support" : "Contact support";

  // Only a server-recorded "paid" status is treated as confirmed; the redirect itself proves nothing.
  const view =
    status === "paid"
      ? { Icon: CheckCircle2, color: "text-emerald-600", title: "Payment verified", text: "Your payment is confirmed and your downloads are unlocked. Check your email for login credentials, then open your dashboard." }
      : status === "created"
        ? { Icon: Clock, color: "text-mint", title: "Confirming your payment", text: "We are waiting for confirmation from the payment processor. This page normally updates within a few seconds; keep your order reference if you contact support." }
        : { Icon: XCircle, color: "text-rose-400", title: "We could not confirm this payment", text: "If money was deducted, it will be reconciled automatically or reversed by your bank. Contact support with your order reference and we will sort it out." };

  return (
    <Container className="grid min-h-[60vh] place-items-center py-16 text-center">
      <div className="max-w-md" role="status">
        <view.Icon aria-hidden className={`mx-auto size-14 ${view.color}`} />
        <h1 className="mt-5 font-display text-3xl font-semibold">{view.title}</h1>
        <p className="mt-3 text-muted">{view.text}</p>
        {valid && <p className="mt-2 text-xs text-subtle">Order reference: {orderId}</p>}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {status === "paid" ? (
            <>
              <ButtonLink href="/dashboard" size="lg">
                Open my dashboard
              </ButtonLink>
              <ButtonLink href="/" size="lg" variant="secondary">
                Back to home
              </ButtonLink>
            </>
          ) : (
            <>
              {status !== "created" && (
                <ButtonLink href="/checkout" size="lg">
                  Try again
                </ButtonLink>
              )}
              <ButtonLink href={supportHref} size="lg" variant="secondary">
                {waUrl && <MessageCircle aria-hidden className="size-4" />} {supportLabel}
              </ButtonLink>
            </>
          )}
        </div>
        {status === "created" && <StatusPoller orderId={orderId} />}
        {orderId.startsWith("stripe_") && status !== "paid" && <StripeVerifier sessionId={orderId.slice(7)} />}
      </div>
    </Container>
  );
}
