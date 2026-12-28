import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { CheckoutClient } from "@/components/checkout/checkout-client";
import { checkoutOpen } from "@/lib/checkout-gate";
import { isLiveCheckoutEnabled, isRazorpayTestMode, razorpayCreds } from "@/lib/env";
import { isContentReady } from "@/lib/settings";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default async function CheckoutPage() {
  const ready = await isContentReady();
  const testMode = isRazorpayTestMode();
  const configured = Boolean(razorpayCreds());
  const open = configured && checkoutOpen({ testMode, liveEnabled: isLiveCheckoutEnabled(), contentReady: ready });

  return (
    <Container className="grid min-h-[60vh] justify-items-center py-8 sm:py-16 lg:items-center">
      <CheckoutClient open={open} testMode={testMode} />
    </Container>
  );
}
