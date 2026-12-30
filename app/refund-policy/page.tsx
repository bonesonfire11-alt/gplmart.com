import { InfoPage, infoMetadata } from "@/components/ui/info-page";

export const metadata = infoMetadata(
  "Refund policy - 30-day unused-purchase guarantee",
  "GPLMart refund policy: 30-day money-back guarantee on eligible undownloaded digital products, how to request a refund, and what is not refundable.",
  "/refund-policy",
);

export default function RefundPolicyPage() {
  return (
    <InfoPage title="Refund policy" description="How refunds work for GPLMart digital products.">
      <h2>1. The 30-day money-back guarantee</h2>
      <p>
        Eligible unused digital-product purchases are covered by a 30-day money-back guarantee. If you bought the
        wrong item or changed your mind before downloading the files, message us within 30 days of purchase and we will refund the payment.
      </p>
      <p>
        The guarantee covers accidental or unused purchases while keeping instant digital delivery sustainable.
        Once files have been downloaded, they cannot be returned.
      </p>

      <h2>2. What is refundable</h2>
      <ul>
        <li>Digital products (skill packs, ebooks, spreadsheets, template kits, the Liquid bundle) - in full, within 30 days of purchase, if you have not downloaded the files</li>
      </ul>
      <p>
        Digital downloads that have already been downloaded are not refundable.
      </p>
      <p>
        Refunds are returned to the original payment method (card, UPI, wallet or net-banking) through our
        payment processor.
      </p>

      <h2>3. When we may decline a refund</h2>
      <p>We may refuse or partially grant a refund where:</p>
      <ul>
        <li>The request arrives more than 30 days after purchase</li>
        <li>There is evidence of abuse - for example bulk downloading followed immediately by a refund request, or sharing access publicly</li>
        <li>The issue was already resolved and the customer confirmed resolution</li>
        <li>The purchase is disputed through a chargeback while a refund request is open (the chargeback takes precedence)</li>
      </ul>
      <p>These are judgment calls, applied fairly - most refund requests are honoured.</p>

      <h2>4. How to request a refund</h2>
      <ul>
        <li>Message us on WhatsApp or email with your order ID and the email used at checkout</li>
        <li>Briefly describe the reason for the request - this is for our records, not a gate</li>
        <li>We respond within 2 business days and process approved refunds immediately</li>
      </ul>
      <p>
        Approved refunds typically reflect in 5-7 business days, depending on your bank or card provider.
        UPI refunds are usually faster.
      </p>

      <h2>5. After a refund</h2>
      <ul>
        <li>Product download access for the refunded item ends when the refund is processed</li>
        <li>Other purchases on your account are not affected</li>
      </ul>

      <h2>6. Chargebacks</h2>
      <p>
        Please contact us before raising a dispute with your bank - most issues are resolved faster and without
        the administrative delay of a chargeback. A chargeback raised in bad faith may result in the account
        being permanently blocked.
      </p>

      <h2>7. Currency of refunds</h2>
      <p>
        Refunds are issued to the original payment method in the currency used for the original charge. Your bank or card provider may apply its own conversion rate or fees if your account currency differs.
      </p>

      <h2>8. Contact</h2>
      <ul>
        <li>Hexkey Infotech Private Limited, House No 1001, Phase 4, Sector 59, S.A.S. Nagar, Mohali, Punjab 160059, India</li>
      </ul>
      <p>Or through the <a href="/contact">contact page</a>.</p>
    </InfoPage>
  );
}
