import type { CalculatorDefinition } from "../types";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const marketplaceFeeCalculator = {
  id: "marketplace-fee",
  slug: "marketplace-fee",
  category: "ecommerce",
  title: "Marketplace Fee Calculator",
  shortTitle: "Marketplace fees",
  h1: "Marketplace Fee Calculator",
  description:
    "Free marketplace fee calculator. Estimate referral fees, payment fees, closing fees, net proceeds and profit for Amazon, eBay, Etsy or other marketplaces using editable rates.",
  keywords: ["marketplace fee calculator", "amazon seller fee calculator", "ebay fee calculator", "etsy fee calculator", "marketplace profit calculator"],
  icon: "scale",
  inputs: [
    currencyInput(),
    moneyInput("itemPrice", "Item price", "32", "Product price before shipping charged to the customer."),
    moneyInput("shippingCharged", "Shipping charged to buyer", "5.99", "Shipping paid by the buyer. Some marketplaces apply referral fees to shipping; this model treats it as part of the customer payment."),
    moneyInput("productCost", "Product cost", "12", "Your cost for the item sold."),
    moneyInput("fulfillmentCost", "Fulfillment cost", "6.25", "Postage, marketplace fulfillment, pick-pack or delivery cost."),
    percentInput("referralFeePct", "Referral or commission fee", "15", "Editable marketplace commission percentage. Category rules vary widely."),
    moneyInput("closingFee", "Fixed closing or listing fee", "0.30", "Editable fixed marketplace fee per sale."),
    percentInput("paymentFeePct", "Payment processing percentage", "2.5", "Editable payment percentage where the marketplace separates it from commission."),
    moneyInput("paymentFixedFee", "Fixed payment fee", "0.25", "Editable fixed payment cost per sale."),
    moneyInput("advertisingCost", "Advertising cost per sale", "3.75", "Marketplace ads or external acquisition cost attributed to the order."),
  ],
  exampleValues: { currency: "USD", itemPrice: "32", shippingCharged: "5.99", productCost: "12", fulfillmentCost: "6.25", referralFeePct: "15", closingFee: "0.30", paymentFeePct: "2.5", paymentFixedFee: "0.25", advertisingCost: "3.75" },
  formula: "Profit = item price + shipping charged − referral fee − payment fees − closing fee − product cost − fulfillment − advertising",
  formulaExplanation:
    "Marketplace fees are first calculated on the customer payment using editable percentage and fixed assumptions. Net proceeds are then reduced by product, fulfillment and advertising cost. Effective fee rate compares marketplace and payment fees with the total customer payment.",
  workedExample: {
    title: "Example: $32 item plus $5.99 shipping at a 15% referral fee",
    steps: [
      "Customer payment is $32 + $5.99 = $37.99.",
      "Referral fee is calculated on that customer payment using the editable rate.",
      "Payment and closing fees are added to estimate total platform deductions.",
      "Product, fulfillment and advertising costs are subtracted from net proceeds to estimate profit.",
    ],
    result: "The result separates platform deductions from seller costs so you can tell whether a low margin comes from fees or fulfillment economics.",
  },
  content: [
    {
      heading: "Why marketplaces need a different calculator",
      paragraphs: [
        "Marketplace economics are not the same as payment processing. A marketplace can charge category referral fees, fixed closing fees, listing fees, fulfillment fees, advertising costs and payment processing in different combinations. Some apply commission to shipping while others do not.",
        "This calculator uses a transparent editable structure rather than pretending one marketplace rate applies everywhere. Enter the exact fee preview for the category, marketplace account and fulfillment method you are evaluating.",
      ],
    },
    {
      heading: "Treat shipping consistently",
      paragraphs: [
        "If a marketplace charges referral commission on the total buyer payment including shipping, include buyer shipping in the commission base as this model does. If the marketplace excludes shipping from commission, set shipping charged to zero and model shipping separately so you do not overstate the fee.",
        "Marketplace fulfillment programs may combine postage, storage and handling into a different fee schedule. Enter the per-order amount you expect rather than duplicating the same cost in both fulfillment and product cost.",
      ],
    },
    {
      heading: "Use the comparison table for fee sensitivity",
      paragraphs: [
        "Referral rates can change by category or price band. The scenario table shows how profit changes at several commission rates while holding your other assumptions constant. This exposes whether a product survives a category-rate difference or only works at the most favorable possible fee.",
        "A positive margin after fees is still not the whole business. Returns, storage, stranded inventory, account-level subscriptions, promotional discounts and customer service can all change real profitability.",
      ],
    },
  ],
  faq: [
    { question: "Can this calculator be used for Amazon, eBay or Etsy?", answer: "Yes, but only with editable rates from the specific marketplace and category. The calculator does not claim a universal Amazon, eBay or Etsy fee because rules and fee types differ." },
    { question: "What is an effective marketplace fee rate?", answer: "It is total marketplace and payment fees divided by the customer payment. It includes percentage, fixed and closing fees but not product or fulfillment costs." },
    { question: "Should advertising be treated as a marketplace fee?", answer: "Advertising is shown separately because it is usually discretionary and campaign-driven. It is still subtracted in the profit estimate because it affects the economics of the sale." },
    { question: "Does this include monthly seller subscriptions or storage fees?", answer: "Not automatically. Add an allocated per-order amount to fulfillment cost if you want a conservative planning estimate." },
  ],
  relatedCalculators: ["payment-processing-fee", "shopify-profit", "product-pricing", "profit-margin"],
  relatedArticles: [
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Compare marketplace and owned-store economics before choosing a channel." },
  ],
  references: [
    { href: "https://sell.amazon.com/pricing", label: "Amazon seller pricing and referral fees" },
    { href: "https://www.ebay.com/help/selling/fees-credits-invoices/fee-tables?id=4822", label: "eBay selling fee tables" },
  ],
  disclaimer: "Marketplace rules change by category, region, account type and fulfillment method. Enter the fee schedule shown for your own listing; this calculator does not determine tax or legal compliance.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;
