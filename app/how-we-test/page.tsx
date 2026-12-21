import { InfoPage, infoMetadata } from "@/components/ui/info-page";

export const metadata = infoMetadata(
  "How We Test - GPLMart Editorial Standards",
  "The standards behind every GPLMart review, comparison and roundup - how products are evaluated, how scores work, and how the publication makes money.",
  "/how-we-test",
);

export default function HowWeTestPage() {
  return (
    <InfoPage
      title="How we test"
      description="The standards behind every review, comparison and roundup on GPLMart."
    >
      <h2>Every product is scored against the same yardstick</h2>
      <p>
        Reviews on GPLMart use a five-point scale. A score is never a summary of features - it is a
        judgment about value: what the product does, what it costs at official pricing, what it is
        like to actually live with, and what else you could buy instead. A 4.5 means we would spend
        our own money on it without hesitation. A 3.0 means it works, but you should know what you
        are giving up. We do not publish scores above 4.5 often, and we do not publish them because
        a company asked.
      </p>

      <h2>What testing means here</h2>
      <p>
        Our writers use the tools they review in real work - editing actual videos, migrating actual
        sites, running actual passwords through actual password managers. Where an article references
        measurements - speeds, export times, support response times - those numbers come from our own
        test runs, not vendor spec sheets. Where we compare pricing, we quote the official price on
        the vendor&apos;s site at the time of writing and say so.
      </p>

      <h2>What we promise</h2>
      <ul>
        <li>No vendor reads, edits or approves a review before publication.</li>
        <li>No score, ranking or verdict is for sale - ever.</li>
        <li>Every review names the product&apos;s weaknesses, not just its strengths.</li>
        <li>Roundups explain how picks were chosen, in the article, up front.</li>
        <li>When we get something wrong, we correct the article and say so.</li>
      </ul>

      <h2>How GPLMart makes money</h2>
      <p>
        GPLMart earns revenue three ways: display advertising, affiliate links on some articles, and
        the sale of our own digital products (templates, ebooks, spreadsheet systems and code bundles
        we build ourselves). When an article contains an affiliate link, the price you pay never
        changes, and the relationship never changes the verdict - many of our highest-scored products
        have no affiliate program at all, and some poorly-scored ones do. Advertising never influences
        editorial. The digital products we sell are clearly separated from editorial coverage.
      </p>

      <h2>Testing protocols by category</h2>
      <p>
        Each coverage area has its own yardstick, because what makes a good VPN is nothing like what
        makes a good video editor. These are the questions every review in the category must answer:
      </p>
      <ul>
        <li>
          <strong>VPN &amp; privacy:</strong> Speed loss measured on the same connection before and after,
          streaming service access tested hands-on, jurisdiction and ownership history examined, logging
          policy read in full - including who has actually audited it.
        </li>
        <li>
          <strong>Security &amp; antivirus:</strong> Independent lab results (AV-TEST, AV-Comparatives) cross-checked
          against our own malware-sample runs, system performance impact measured during real work,
          renewal pricing documented - including what year two actually costs.
        </li>
        <li>
          <strong>Hosting &amp; websites:</strong> Real sites deployed, load times measured from multiple regions,
          support contacted with real problems at inconvenient hours, renewal pricing and checkout
          upsells documented screen by screen.
        </li>
        <li>
          <strong>AI tools:</strong> Tested against the same fixed set of real tasks - writing, analysis,
          coding, research - across every tool in the comparison, with usage limits hit and documented,
          not theorized.
        </li>
        <li>
          <strong>Video &amp; creativity:</strong> Real projects edited start to finish - not benchmark files -
          with export times measured on commodity hardware, because that is what most readers own.
        </li>
        <li>
          <strong>Streaming &amp; entertainment:</strong> Catalog depth checked, ad experience timed, total
          cost calculated at current pricing - including what a rotation strategy actually saves.
        </li>
      </ul>

      <h2>Corrections</h2>
      <p>
        Software changes fast and prices change faster. If you spot something out of date or wrong,
        tell us through the <a href="/contact">contact page</a> - a human reads it, and corrections
        are made in the article itself.
      </p>
    </InfoPage>
  );
}
