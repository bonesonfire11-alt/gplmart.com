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

1. Create `lib/tools/calculators/<id>.ts`.
2. Export a `CalculatorDefinition` using `satisfies CalculatorDefinition`.
3. Give it a unique lowercase `id`, `slug` and an existing or newly reserved `category`. Add the `id` to the `CalculatorId` union in `lib/tools/types.ts` so runtime wiring and related-tool references remain type-safe.
4. Define inputs using the shared input types:
   - `number` for numeric fields, with `min`, `max`, `step` and `inputMode` where appropriate
   - `select` for dropdowns and calculation modes
   - `slider` for bounded numeric choices
   - `date` for date-only values
   - `visibleWhen` for inputs that apply only to one mode
5. Add `exampleValues` covering every input used by the default mode and give hidden mode-specific inputs realistic defaults. Registry integration tests exercise every select-mode value, so alternate modes must be valid with those defaults.
6. Write original explanatory content:
   - one exact formula
   - a plain-language formula explanation
   - a worked example with correct arithmetic
   - useful sections that answer the reader's real decision-making questions
   - concise FAQs
   - a disclaimer when the calculation simplifies tax, finance, health, construction or other high-impact topics
7. Import and register the definition in `lib/tools/registry.ts`.
8. Add a pure calculation function in `lib/tools/calculation-functions/<id>.ts`, reusing the result helpers in `lib/tools/calculation-functions/helpers.ts`.
9. Create `components/tools/runtimes/<id>.tsx` following one of the existing runtime files, then add it to the runtime map in `app/tools/calculators/[category]/[slug]/page.tsx`.
10. Wire the function into the dispatcher in `lib/tools/calculations.ts`. The dispatcher is exhaustive over `CalculatorId`; TypeScript should fail if a registered calculator has no calculation function.
11. Add unit and edge-case tests before considering the tool complete. Shared formula coverage lives in `lib/tools/calculations.test.ts`; expansion and mode-integration coverage lives in `lib/tools/calculations-phase-two.test.ts`. Cover every calculation mode, every hidden-input branch and mathematically undefined outputs.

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

Before committing a new calculator, run:

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

For a real-browser smoke test, start the production build in one terminal:

```bash
npm start -- -p 3100
```

Then run this in another terminal:

```bash
npm run test:tools:browser
```

The browser script checks mobile, tablet and desktop overflow, keyboard reachability, labels, calculator interactions, directory search, canonical metadata and structured data. It requires a local Chrome or Chromium executable; set `CHROME_PATH` if auto-detection fails and `TOOLS_BASE_URL` if the server uses a different port.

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
