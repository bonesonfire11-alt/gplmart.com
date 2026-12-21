import { Container } from "@/components/ui/container";
import { infoMetadata } from "@/components/ui/info-page";
import { SubscriptionCalculator } from "./calculator";

export const metadata = infoMetadata(
  "Subscription Cost Calculator - What Do Your Subscriptions Really Cost?",
  "Free interactive calculator: add up every subscription you pay for and see the real monthly, yearly and 5-year cost. Most people underestimate by half.",
  "/tools/subscription-calculator",
);

export default function SubscriptionCalculatorPage() {
  return (
    <Container className="py-10 sm:py-14">
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">Free tool</p>
      <h1 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">
        What do your subscriptions actually cost?
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">
        Streaming, AI tools, cloud storage, apps - each one is &quot;just a few dollars a month.&quot;
        Add them up honestly. Select everything you pay for, add anything we missed,
        and look at the five-year number. That one usually hurts.
      </p>

      <div className="mt-9">
        <SubscriptionCalculator />
      </div>

      <div className="prose-sm mt-14 max-w-3xl space-y-4 border-t border-line pt-8 text-muted">
        <h2 className="font-display text-xl font-bold text-fg">Why the five-year number matters</h2>
        <p className="leading-relaxed">
          Subscriptions are priced to feel small. $9.99 a month is below the mental threshold where most
          people bother to think - and that is precisely the point. Spread across five years, though, a
          single $9.99 subscription costs $599. A typical stack of ten services crosses $10,000. Framing
          the cost in years, not months, is the only honest way to compare it against the other things
          that money could be: travel, savings, or simply not working those hours.
        </p>
        <h2 className="font-display text-xl font-bold text-fg">What to do with the result</h2>
        <p className="leading-relaxed">
          You do not need to cancel everything. The method that works is the rotation: keep one streaming
          service at a time and rotate monthly, audit twice a year, and prefer annual plans only for the
          two or three services you genuinely use weekly. Our subscription audit guide walks through the
          full process, including how to find the subscriptions hiding in your bank statement.
        </p>
      </div>
    </Container>
  );
}
