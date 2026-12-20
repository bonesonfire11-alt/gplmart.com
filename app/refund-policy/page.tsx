import { InfoPage, infoMetadata } from "@/components/ui/info-page";

export const metadata = infoMetadata(
  "Refund policy - 30-day money-back guarantee",
  "GPLMart refund policy: 30-day money-back guarantee on digital products and software licenses, how to request a refund on WhatsApp or email, and what is and is not refundable.",
  "/refund-policy",
);

export default function RefundPolicyPage() {
  return (
    <InfoPage title="Refund policy" description="How refunds work for GPLMart digital products.">
      <h2>1. The 30-day money-back guarantee</h2>
      <p>
        Every purchase is covered by a 30-day money-back guarantee. If what you bought does not work for
        you, message us on WhatsApp or email within 30 days of purchase and we will refund the payment.
      </p>
      <p>
        The guarantee exists because digital resources can only be evaluated after download. We would rather
        refund an unhappy customer than hold money for something that did not help.
      </p>

      <h2>2. What is refundable</h2>
      <ul>
        <li>Digital products (skill packs, ebooks, spreadsheets, template kits, the Liquid bundle) - in full, within 30 days of purchase, if you have not downloaded the files</li>
        <li>Software licenses - refundable within 24 hours of purchase, before the license key is delivered</li>
      </ul>
      <p>
        Software keys that have already been delivered cannot be refunded - once a key is issued it cannot be
        returned to the supplier. Digital downloads that have already been downloaded are also not refundable.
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
        <li>Briefly describe what did not work - this is for our records, not a gate</li>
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
        <li>Software keys that were already delivered remain valid</li>
      </ul>

      <h2>6. Chargebacks</h2>
      <p>
        Please contact us before raising a dispute with your bank - most issues are resolved faster and without
        the administrative delay of a chargeback. A chargeback raised in bad faith may result in the account
        being permanently blocked.
      </p>

      <h2>7. Currency of refunds</h2>
      <p>
        Refunds are issued in the currency you were charged - INR for India purchases, USD elsewhere. Your bank
        may apply its own conversion rate if your account currency differs.
      </p>

      <h2>8. Contact</h2>
      <ul>
        <li>India: Ramanashree Arcade, 18, Mahatma Gandhi Rd, Craig Park Layout, Ashok Nagar, Bengaluru, Karnataka 560001</li>
        <li>USA: 202 Main Street, Wasco, Oregon 97065</li>
      </ul>
      <p>Or through the <a href="/contact">contact page</a>.</p>
    </InfoPage>
  );
}
