import type { CalculatorDefinition } from "../types";
import { countInput, currencyInput, moneyInput, percentInput } from "./shared";

export const paymentProcessingFeeCalculator = {
  id: "payment-processing-fee",
  slug: "payment-processing-fee",
  category: "ecommerce",
  title: "Payment Processing Fee Calculator",
  shortTitle: "Payment fees",
  h1: "Payment Processing Fee Calculator",
  description:
    "Free payment processing fee calculator. Calculate percentage plus fixed fees, net received, effective rate and the amount to charge to receive a target net.",
  keywords: ["payment processing fee calculator", "credit card fee calculator", "paypal fee calculator", "stripe fee calculator", "gross up payment fees"],
  icon: "dollar",
  popular: true,
  inputs: [
    {
      id: "mode",
      type: "select",
      label: "Calculation mode",
      defaultValue: "deduct",
      help: "Deduct fees from a payment, or gross up a charge so a target net remains after fees.",
      options: [
        { value: "deduct", label: "Fees deducted from payment" },
        { value: "gross-up", label: "Charge enough to receive a target net" },
      ],
    },
    currencyInput(),
    moneyInput("amount", "Payment or desired net amount", "100", "In deduct mode this is the customer payment. In gross-up mode it is the net amount you want to receive."),
    percentInput("feePct", "Percentage fee", "2.9", "Editable processor percentage. Do not assume every processor or card type uses this example."),
    moneyInput("fixedFee", "Fixed fee per transaction", "0.30", "Editable fixed authorization or transaction fee."),
    countInput("monthlyTransactions", "Monthly transactions", "250", "Optional transaction count used to estimate monthly fee cost.", { required: false }),
  ],
  exampleValues: { mode: "deduct", currency: "USD", amount: "100", feePct: "2.9", fixedFee: "0.30", monthlyTransactions: "250" },
  formula: "Fee = payment × percentage rate + fixed fee; gross-up charge = (desired net + fixed fee) ÷ (1 − percentage rate)",
  formulaExplanation:
    "Processors commonly combine a percentage of the payment with a fixed amount. Because the fixed fee does not scale, small payments have a higher effective rate. Gross-up mode solves the reverse equation so the remaining net matches the amount you want.",
  workedExample: {
    title: "Example: $100 payment at 2.9% plus $0.30",
    steps: ["Calculate percentage cost: $100 × 2.9% = $2.90.", "Add fixed cost: $2.90 + $0.30 = $3.20.", "Subtract from payment: $100 − $3.20 = $96.80 net.", "Effective rate is $3.20 ÷ $100 = 3.2%, not 2.9%."],
    result: "The processor fee is $3.20, the net received is $96.80, and the effective rate is 3.2%.",
  },
  content: [
    {
      heading: "Why effective rate is not the advertised percentage",
      paragraphs: [
        "A headline rate such as 2.9% excludes the fixed transaction fee. On a $100 payment, a $0.30 fixed fee adds only 0.3 percentage points. On a $5 payment, it adds 6 percentage points. Effective rate therefore depends on ticket size as well as the processor quote.",
        "International cards, premium cards, currency conversion, chargebacks, refunds, payout timing and network or assessment fees can further change the real cost. Enter the exact assumptions from the processor or payout report you are modeling.",
      ],
    },
    {
      heading: "When gross-up pricing is appropriate",
      paragraphs: [
        "Gross-up mode calculates the customer charge needed for you to receive a chosen net after fees. It is useful for invoices, service calls and one-off payments, but it is not always appropriate or permitted to pass card fees to customers.",
        "Surcharging rules vary by jurisdiction, card network, payment method and merchant agreement. Some places restrict or prohibit surcharges, while debit and prepaid cards can have different treatment. Confirm the legal and contractual position before adding a fee at checkout.",
      ],
    },
    {
      heading: "Compare processors on your own transaction mix",
      paragraphs: [
        "The cheapest processor for one business is not automatically cheapest for another. Average order value, monthly volume, card mix, international share, refund rate and payout requirements all change cost. The monthly transaction input turns one-payment math into a simple volume estimate.",
        "Do not compare a flat-rate quote with an interchange-plus quote using only the headline markup. Interchange-plus can be cheaper for some card mixes and more expensive for others; the transparent inputs here let you model either structure when you know the underlying assumptions.",
      ],
    },
  ],
  faq: [
    { question: "How do you calculate payment processing fees?", answer: "Multiply the payment amount by the percentage rate and add the fixed fee. Net received is the payment minus that total fee." },
    { question: "How do I charge enough to cover processing fees?", answer: "Use gross-up mode. The charge equals desired net plus fixed fee, divided by one minus the percentage fee rate. Check local surcharge and processor rules before passing fees to customers." },
    { question: "Why is the effective rate higher than the percentage rate?", answer: "The fixed fee adds a larger proportional cost to smaller payments. Effective rate is total fee divided by the customer charge." },
    { question: "Are Stripe, PayPal, Square and Shopify rates all the same?", answer: "No. Rates and fee treatment vary by provider, country, payment method, card type, volume and merchant agreement. This calculator deliberately uses editable assumptions rather than claiming one universal current rate." },
  ],
  relatedCalculators: ["shopify-fee", "marketplace-fee", "product-pricing", "profit-margin"],
  relatedArticles: [
    { href: "/blog/shopify-review-honest-assessment", label: "Shopify Review 2026", description: "See how payment and platform costs fit into a real ecommerce stack." },
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Plan payment costs before choosing products and prices." },
  ],
  references: [
    { href: "https://stripe.com/pricing", label: "Stripe pricing" },
    { href: "https://stripe.com/pricing/local-payment-methods", label: "Stripe payment-method pricing details" },
  ],
  disclaimer: "Processor pricing, surcharge rules, refund treatment and card-network costs vary. Confirm your merchant agreement and local rules before charging customers or changing providers.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
  rateVerification: {
    verifiedAt: "2026-12-28",
    summary: "The 2.9% plus $0.30 default is a published US domestic online-card example checked against Stripe pricing. It is only a transparent starting point; other processors, countries, payment methods, card types and merchant agreements can differ.",
  },
} satisfies CalculatorDefinition;
