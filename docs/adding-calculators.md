# Adding calculators to GPLMart Free Tools

The tools platform is intentionally configuration-driven. A calculator consists of four separate layers:

1. **Definition** - a plain-data file in `lib/tools/calculators/` describing inputs, SEO copy, examples, formula text and related resources.
2. **Calculation** - a pure function in `lib/tools/calculation-functions/` that accepts parsed values and returns structured results.
3. **Runtime binding** - a small client file in `components/tools/runtimes/` that connects one calculation function to the shared engine, keeping calculator-specific math out of the directory pages and shared shell.
4. **Presentation** - the shared client engine in `components/tools/calculator-engine.tsx`, which renders inputs, validation, live results, tables, charts, copy/reset/example controls and accessible status text.

Do not copy a calculator page to add another calculator. New tools should reuse the dynamic routes already present at:

- `/tools/calculators/[category]`
- `/tools/calculators/[category]/[slug]`

## Add a new calculator

1. Create `lib/tools/calculators/<id>.ts` with `defineTool()` (or `defineProject()` for material estimators, which adds the unit system, currency and estimate disclaimer). Use the id as the slug.
2. Add the id to the `CalculatorId` union in `lib/tools/types.ts` and register the definition in `lib/tools/registry.ts`.
3. Add a pure function to a domain module in `lib/tools/calculation-functions/` and wire it into `lib/tools/calculations.ts`.
4. Create `components/tools/runtimes/<id>.tsx`, then run `node scripts/sync-tool-runtimes.mjs` to regenerate the lazy loader.
5. Include an original formula, checked worked example, sections, FAQs, related calculators and verified references. Link published articles only when they are genuinely relevant; do not force a weak blog internal link just to fill the slot.
6. Add value, edge-case and unit-consistency tests. Add the keyword to `docs/tools-keyword-map.md`; primary keywords must be unique.

### Input types

`number`, `slider`, `select`, `date` (`defaultToday` uses the visitor's date), `time`, `text` and `rows`. A `rows` input is a repeatable group (rooms, loans, shifts) whose raw value is a JSON array. `visibleWhen` works for top-level inputs and for columns within a row.

### Measurements

Give a number input a `unit` dimension and put `{u}` in its label (the `measure()` helper does both). Imperial values are the defaults; switching the `system` select converts them. Calculation functions convert to SI with `toSi()`. Shared geometry, waste, package rounding and cost helpers are in `lib/tools/construction/`.

### Energy and automotive patterns

Energy calculators use `lib/tools/calculators/energy-inputs.ts` and pure functions in `lib/tools/calculation-functions/energy.ts`. Keep power (W/kW) separate from energy (Wh/kWh), make every tariff editable, and state clearly whether a quantity is battery-side energy or energy drawn from the wall. Do not present solar sizing, battery sizing or payback scenarios as certified designs, installation instructions or guaranteed returns.

Automotive calculators use `lib/tools/calculators/auto-inputs.ts` and `lib/tools/calculation-functions/automotive.ts`. Normalize distance, volume and efficiency inside the pure functions; distinguish US gallons from imperial gallons and support both distance-per-energy and energy-per-distance conventions. Lease, loan, depreciation, charging and ownership figures are editable scenarios, not lender offers, manufacturer data or market valuations.

## Calculation rules

Calculation functions must be pure. They must not read browser state, local storage, analytics, network resources, databases or environment variables.

Every calculation must handle:

- empty and malformed input
- decimal input
- negative values where mathematically valid
- division by zero
- impossible or undefined results without displaying `Infinity`, `-Infinity` or `NaN`
- optional inputs that are intentionally blank
- precision appropriate to the unit being displayed

Return `null` inside a `ResultValue` when a result is mathematically undefined. The UI renders that as "Not applicable" instead of exposing a broken number.

For platform-specific pricing, marketplace, payment or tax assumptions:

- make rates editable inputs rather than hard-coding them into the calculation path
- cite official documentation in `references`
- use `rateVerification` when a page includes published example rates
- state the verification date, market, plan, payment method and billing-term limitations
- never describe a cached third-party rate as universally current

Tax calculators must support user-entered rates and inclusive/exclusive modes. They must explain geographical limits and must not infer a jurisdiction, nexus, product taxability or filing obligation.

## Categories

All calculator category metadata lives in `lib/tools/taxonomy.ts`. Reserved categories may exist in the type system and metadata before launch, but `activeCalculatorCategories()` only exposes categories that contain at least one registered calculator. Do not publish empty category pages, placeholder tools or thin doorway pages.

The reserved future sections are:

- converters
- generators
- developer tools
- SEO tools
- image tools
- text tools

They are architectural reservations only. They should not appear in navigation or sitemap output until functional tools exist.

## Units and currencies

For currency calculators, reuse `currencyInput()` from `lib/tools/calculators/shared.ts`. Currency selection changes formatting only; it does not imply exchange-rate conversion.

Metric/imperial conversion helpers live in `lib/tools/units.ts`. Use a select input for the user's unit, convert through `convertMeasurement()` inside the pure calculation layer, and clearly label whether the result is metric or imperial. Never silently mix measurement systems.

## SEO behavior

The dynamic calculator route centrally generates:

- unique titles and descriptions
- self-referencing canonicals
- Open Graph and Twitter metadata
- visible breadcrumbs
- BreadcrumbList structured data
- WebApplication structured data
- FAQ structured data
- static generation through `generateStaticParams`

Sitemap inclusion is automatic once a valid calculator is registered because `app/sitemap.ts` reads the same registry. Do not hardcode individual calculator URLs in the sitemap. Directory search, category filters, popular tools and recently added tools also read the registry; use accurate `keywords`, `popular` and `addedAt` fields rather than editing directory pages for each launch.

Do not invent reviews, ratings, author credentials, search-volume numbers or expert endorsements. Do not add aggregate rating schema to tools.

## Advertising placeholders

`components/tools/ad-slot.tsx` is an optional future monetization boundary. It returns nothing unless all of these are true:

- `NEXT_PUBLIC_TOOLS_ADS_ENABLED=true`
- `NEXT_PUBLIC_ADSENSE_CLIENT` is configured
- an ad slot ID is supplied or `NEXT_PUBLIC_TOOLS_ADS_SLOT` is configured
- `consent="granted"` is passed by a future consent-management integration

Do not enable these flags or add publisher/slot IDs without owner approval. Ad placements must remain outside inputs, results and navigation, with reserved vertical space to reduce layout shift.

## Verification checklist

```bash
npm test
npm run typecheck
npm run lint
npm run build
npm run test:tools:browser
```

The browser script discovers calculators and categories from the registry. It starts its own `next start` on `TOOLS_PORT` (default 3100), fails if the port is busy and stops only the processes it started. `TOOLS_BASE_URL` targets an already running server, `EXPECT_CALCULATORS` asserts a count, `CHROME_PATH` selects the browser and `TOOLS_REPORT` sets the JSON report path. It checks status, titles, descriptions, canonicals, structured data, internal links, sitemap entries, interaction, CSV, measurement switching, rows, labels, overflow, LCP and CLS. These are local lab figures, not field Core Web Vitals.

Also inspect the rendered page locally for:

- one H1
- correct canonical URL
- visible breadcrumb trail
- correct example output
- invalid-input behavior
- keyboard-only operation
- mobile layout at approximately 360px width
- no query-string-dependent search or filter pages
- no `NaN`, `Infinity` or undefined output
- scenario tables are numerically consistent with the primary result
- CSV export is available whenever a detailed table is shown
- invalid input replaces values with clearly blank placeholder structure rather than stale results
