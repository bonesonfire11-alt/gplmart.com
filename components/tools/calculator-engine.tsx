"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { Check, Copy, Download, Printer, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";
import { measurementSystem, parseCalculatorInputs, parseRows, visibleCalculatorInputs } from "@/lib/tools/input-engine";
import { formatResultValue } from "@/lib/tools/format";
import { Field, RowsField } from "./field";
import { convertSystemValue } from "@/lib/tools/units";
import type { CalculationResult, CalculatorRuntimeDefinition, MeasurementSystem, ScalarInput, ParsedInputValues, RawInputValues, ResultChart, ResultTable } from "@/lib/tools/types";

function defaultValues(definition: CalculatorRuntimeDefinition): RawInputValues {
  return Object.fromEntries(definition.inputs.map((input) => [input.id, input.defaultValue]));
}

function convertSystem(definition: CalculatorRuntimeDefinition, current: RawInputValues, from: MeasurementSystem, to: MeasurementSystem): RawInputValues {
  const next: RawInputValues = { ...current, system: to };
  const convert = (input: ScalarInput, raw: string) => (input.type === "number" && input.unit ? convertSystemValue(raw, input.unit, from, to) : raw);
  for (const input of definition.inputs) {
    if (input.type === "rows") {
      next[input.id] = JSON.stringify(parseRows(current[input.id] ?? input.defaultValue).map((row) => ({ ...row, ...Object.fromEntries(input.columns.filter((column) => column.id in row).map((column) => [column.id, convert(column, row[column.id] ?? "")])) })));
    } else next[input.id] = convert(input, current[input.id] ?? input.defaultValue);
  }
  return next;
}

const noSubscription = () => () => {};
function localToday(): string {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

function ResultTableView({ table, currency }: { table: ResultTable; currency: string }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-white shadow-sm">
      <table className="w-full min-w-[430px] border-collapse bg-white text-sm">
        <caption className="border-b border-line bg-ink-800/70 px-4 py-2.5 text-left text-xs font-bold uppercase tracking-[0.14em] text-subtle">
          {table.caption}
        </caption>
        <thead>
          <tr className="border-b border-line text-left">
            <th scope="col" className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-subtle">
              {table.columns[0]}
            </th>
            {table.columns.slice(1).map((column) => (
              <th key={column} scope="col" className="px-4 py-2.5 text-right text-xs font-bold uppercase tracking-wider text-subtle">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={`${row.label}-${rowIndex}`} className="border-b border-line/60 last:border-0">
              <th scope="row" className="px-4 py-3 text-left font-semibold text-fg">
                {row.label}
              </th>
              {row.values.map((cell, index) => (
                <td key={`${row.label}-${index}`} className={`px-4 py-3 text-right tabular-nums ${cell.kind === "currency" && Number(cell.value) < 0 ? "font-semibold text-red-700" : "text-muted"}`}>
                  {formatResultValue(cell, currency)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ResultChartView({ chart, currency }: { chart: ResultChart; currency: string }) {
  const max = Math.max(...chart.bars.map((bar) => Math.abs(bar.value)), 1);
  const label = chart.bars.map((bar) => `${bar.label}: ${formatResultValue(bar.display, currency)}`).join(", ");
  return (
    <div className="flex h-full flex-col rounded-xl border border-line bg-white p-5 shadow-sm">
      <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-subtle">{chart.title}</h3>
      <div role="img" aria-label={label} className="mt-4 flex flex-1 flex-col justify-evenly gap-3">
        {chart.bars.map((bar) => {
          const width = Math.max(2, (Math.abs(bar.value) / max) * 100);
          const valueLabel = formatResultValue(bar.display, currency);
          return (
            <div key={bar.label} tabIndex={0} title={`${bar.label}: ${valueLabel}`} className="rounded-md outline-none transition focus:ring-2 focus:ring-accent/20">
              <div className="mb-1 flex items-center justify-between gap-3 text-xs">
                <span className="font-semibold text-fg">{bar.label}</span>
                <span className="tabular-nums text-muted">{valueLabel}</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-ink-700">
                <div className={`h-full rounded-full transition-colors hover:brightness-110 ${bar.value < 0 ? "bg-red-600" : "bg-accent"}`} style={{ width: `${width}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SkeletonBar({ className }: { className: string }) {
  return <span className={`block rounded bg-line/80 ${className}`} />;
}

function ErrorShapePlaceholders({ shape }: { shape: CalculationResult | null }) {
  if (!shape) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      <div className="mt-3 space-y-3">
        {shape.results.slice(1).map((item, index) => (
          <div key={`${item.label}-${index}`} className={`rounded-lg border p-4 ${item.primary ? "border-accent/15 bg-accent/5" : "border-line bg-white"}`}>
            <div className="flex items-baseline justify-between gap-4">
              <SkeletonBar className="h-4 w-28" />
              <SkeletonBar className={`${item.primary ? "h-8 w-24" : "h-6 w-20"}`} />
            </div>
            {item.help && <SkeletonBar className="mt-2 h-3 w-4/5" />}
          </div>
        ))}
      </div>
      {shape.note && (
        <div className="mt-4 rounded-lg border border-line bg-white p-4">
          <SkeletonBar className="h-4 w-full" />
          <SkeletonBar className="mt-2 h-4 w-3/4" />
        </div>
      )}
    </div>
  );
}

function BreakdownShapePlaceholders({ shape }: { shape: CalculationResult | null }) {
  if (!shape || (!shape.chart && !shape.table)) return null;
  return (
    <div aria-hidden="true" className="contents">
      {shape.chart && (
        <div className="h-full rounded-xl border border-line bg-white p-5 shadow-sm">
          <SkeletonBar className="h-4 w-32" />
          <div className="mt-4 space-y-3">
            {shape.chart.bars.map((bar, index) => (
              <div key={`${bar.label}-${index}`}>
                <div className="mb-1 flex items-center justify-between gap-3">
                  <SkeletonBar className="h-3 w-20" />
                  <SkeletonBar className="h-3 w-14" />
                </div>
                <div className="h-2.5 rounded-full bg-ink-700" />
              </div>
            ))}
          </div>
        </div>
      )}
      {shape.table && (
        <div className="overflow-hidden rounded-xl border border-line bg-white shadow-sm">
          <div className="border-b border-line bg-ink-800/70 px-4 py-2.5">
            <SkeletonBar className="h-3 w-36" />
          </div>
          <div className="divide-y divide-line/60">
            {shape.table.rows.map((row, index) => (
              <div key={`${row.label}-${index}`} className="flex items-center justify-between gap-4 px-4 py-3">
                <SkeletonBar className="h-4 w-28" />
                <div className="flex gap-5">
                  {row.values.map((cell, cellIndex) => (
                    <SkeletonBar key={`${row.label}-${cellIndex}`} className="h-4 w-16" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function csvCell(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

function downloadTableCsv(table: ResultTable, currency: string, filename: string) {
  const lines = [
    table.columns.map(csvCell).join(","),
    ...table.rows.map((row) => [row.label, ...row.values.map((cell) => formatResultValue(cell, currency))].map(csvCell).join(",")),
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function CalculatorEngine({
  definition,
  calculate,
}: {
  definition: CalculatorRuntimeDefinition;
  calculate: (values: ParsedInputValues) => CalculationResult;
}) {
  const [edited, setValues] = useState<RawInputValues>(() => defaultValues(definition));
  const today = useSyncExternalStore(noSubscription, localToday, () => "");
  const values = useMemo(() => {
    const todayFields = definition.inputs.filter((input) => input.type === "date" && input.defaultToday && edited[input.id] === input.defaultValue);
    return today && todayFields.length ? { ...edited, ...Object.fromEntries(todayFields.map((input) => [input.id, today])) } : edited;
  }, [definition, edited, today]);
  const system = measurementSystem(values, definition.inputs);
  const [copied, setCopied] = useState(false);
  const result = useMemo(() => {
    const parsed = parseCalculatorInputs(definition, values);
    if (Object.keys(parsed.errors).length > 0) return { errors: parsed.errors, results: [] } satisfies CalculationResult;
    return calculate(parsed.values);
  }, [calculate, definition, values]);
  const structuralShape = useMemo(() => {
    const structuralRaw = { ...defaultValues(definition), ...definition.exampleValues };
    const parsed = parseCalculatorInputs(definition, structuralRaw);
    if (Object.keys(parsed.errors).length > 0) return null;
    const output = calculate(parsed.values);
    return Object.keys(output.errors).length === 0 && output.results.length > 0 ? output : null;
  }, [calculate, definition]);
  const visibleInputs = useMemo(() => visibleCalculatorInputs(definition, values), [definition, values]);
  const currency = values.currency || "USD";
  const hasErrors = Object.keys(result.errors).length > 0;
  const primaryResults = hasErrors ? [] : result.results.filter((item) => item.primary);
  const secondaryResults = hasErrors ? [] : result.results.filter((item) => !item.primary);
  const hasBreakdown = Boolean(result.chart || result.table || (hasErrors && structuralShape && (structuralShape.chart || structuralShape.table)));
  const breakdownHasChartAndTable = hasErrors ? Boolean(structuralShape?.chart && structuralShape?.table) : Boolean(result.chart && result.table);

  const update = (id: string, value: string) => {
    setCopied(false);
    setValues((current) => (id === "system" ? convertSystem(definition, current, measurementSystem(current, definition.inputs), value === "metric" ? "metric" : "imperial") : { ...current, [id]: value }));
  };

  const reset = () => {
    setCopied(false);
    setValues(defaultValues(definition));
  };

  const loadExample = () => {
    setCopied(false);
    setValues({ ...defaultValues(definition), ...definition.exampleValues });
  };

  const copyResults = async () => {
    if (hasErrors || result.results.length === 0) return;
    const text = [
      definition.title,
      ...result.results.map((item) => `${item.label}: ${formatResultValue(item.value, currency)}`),
      `Calculated with GPLMart: ${typeof window !== "undefined" ? window.location.href : ""}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const exportCsv = () => {
    if (hasErrors || !result.table) return;
    downloadTableCsv(result.table, currency, `${definition.id}-breakdown.csv`);
  };
  const schedules = hasErrors ? [] : (result.schedules ?? []);

  return (
    <div className="min-w-0">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
        <form className="self-start overflow-hidden rounded-2xl border border-line bg-white shadow-[0_18px_50px_rgba(26,115,232,0.08)]" onSubmit={(event) => event.preventDefault()}>
          <div className="h-1.5 bg-gradient-to-r from-accent via-cyan-500 to-emerald-500" aria-hidden="true" />
          <div className="p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Inputs</p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight">Enter your numbers</h2>
                <p className="mt-1 text-sm text-muted">Results update automatically as you type.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={loadExample} className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-accent/20 bg-accent/5 px-3 text-sm font-semibold text-accent transition hover:border-accent/40 hover:bg-accent/10">
                  <Sparkles aria-hidden className="size-4" /> Example
                </button>
                <button type="button" onClick={reset} className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line-strong px-3 text-sm font-semibold text-muted transition hover:bg-ink-800 hover:text-fg">
                  <RotateCcw aria-hidden className="size-4" /> Reset
                </button>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:gap-5">
              {visibleInputs.map((input) =>
                input.type === "rows" ? (
                  <RowsField key={input.id} input={input} value={values[input.id] ?? input.defaultValue} errors={result.errors} raw={values} inputs={definition.inputs} system={system} onChange={(value) => update(input.id, value)} />
                ) : (
                  <Field key={input.id} input={input} value={values[input.id] ?? ""} error={result.errors[input.id]} system={system} onChange={(value) => update(input.id, value)} />
                ),
              )}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-line bg-ink-800/70 p-4 text-sm leading-relaxed text-muted">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                <ShieldCheck aria-hidden className="size-4" />
              </span>
              <p>
                <strong className="font-semibold text-fg">Private by design.</strong> Your inputs stay in this browser tab and are not sent to analytics, advertising or a calculation server.
              </p>
            </div>
          </div>
        </form>

        <section aria-labelledby="calculator-results-heading" className="min-w-0 lg:self-stretch">
          <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_18px_50px_rgba(26,115,232,0.08)] lg:sticky lg:top-24">
            <div className="border-b border-line bg-gradient-to-r from-accent/10 via-white to-cyan-50 px-5 py-4 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Live results</p>
                  <h2 id="calculator-results-heading" className="mt-1 font-display text-2xl font-bold tracking-tight">
                    Your calculation
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {result.table && !hasErrors && (
                    <button
                      type="button"
                      onClick={exportCsv}
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line-strong bg-white px-3 text-sm font-semibold text-muted transition hover:bg-ink-800 hover:text-fg"
                    >
                      <Download aria-hidden className="size-4" /> CSV
                    </button>
                  )}
                  <button type="button" onClick={() => window.print()} className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line-strong bg-white px-3 text-sm font-semibold text-muted transition hover:bg-ink-800 hover:text-fg print:hidden">
                    <Printer aria-hidden className="size-4" /> Print
                  </button>
                  <button
                    type="button"
                    onClick={copyResults}
                    disabled={hasErrors || result.results.length === 0}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-accent px-3 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-5">
              <div aria-live="polite">
                {hasErrors ? (
                  <div>
                    <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-800">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <p className="font-semibold">Check the highlighted fields</p>
                        <p className="font-display text-xl font-bold">Paused</p>
                      </div>
                      <p className="mt-1 text-xs">The calculation will resume automatically when the inputs are valid. Placeholder shapes below are blank, not saved results.</p>
                    </div>
                    <ErrorShapePlaceholders shape={structuralShape} />
                  </div>
                ) : (
                  <dl className="space-y-3">
                    {primaryResults.length > 0 && (
                      <div className={`grid gap-2 rounded-2xl bg-gradient-to-br from-accent-strong via-accent to-cyan-600 p-2 text-white shadow-lg shadow-accent/20 ${primaryResults.length > 1 ? "sm:grid-cols-2" : ""}`}>
                        {primaryResults.map((item) => (
                          <div key={item.label} className="rounded-xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur-sm">
                            <dt className="text-sm font-semibold text-white/75">{item.label}</dt>
                            <dd className={`mt-2 font-display text-3xl font-bold tabular-nums ${item.tone === "negative" ? "text-red-100" : item.tone === "positive" ? "text-emerald-100" : "text-white"}`}>
                              {formatResultValue(item.value, currency)}
                            </dd>
                            {item.help && <p className="mt-1 text-xs leading-relaxed text-white/70">{item.help}</p>}
                          </div>
                        ))}
                      </div>
                    )}
                    {secondaryResults.length > 0 && (
                      <div className="overflow-hidden rounded-xl border border-line bg-white">
                        {secondaryResults.map((item, index) => (
                          <div key={item.label} className={`flex items-start justify-between gap-4 px-4 py-3 ${index > 0 ? "border-t border-line" : ""}`}>
                            <dt className="min-w-0 text-sm font-semibold text-muted">
                              {item.label}
                              {item.help && <span className="mt-1 block text-xs font-normal leading-relaxed text-subtle">{item.help}</span>}
                            </dt>
                            <dd className={`shrink-0 text-right text-lg font-bold tabular-nums ${item.tone === "negative" ? "text-red-700" : item.tone === "positive" ? "text-emerald-700" : "text-fg"}`}>
                              {formatResultValue(item.value, currency)}
                            </dd>
                          </div>
                        ))}
                      </div>
                    )}
                  </dl>
                )}
              </div>

              {!hasErrors && result.note && <p className="mt-4 rounded-xl border border-accent/15 bg-accent/5 p-4 text-sm leading-relaxed text-muted">{result.note}</p>}
            </div>
          </div>
        </section>
      </div>

      {hasBreakdown && (
        <section aria-labelledby="calculator-breakdown-heading" className="mt-8">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Breakdown</p>
              <h2 id="calculator-breakdown-heading" className="mt-1 font-display text-2xl font-bold tracking-tight">
                Detailed comparison
              </h2>
            </div>
            <p className="hidden max-w-md text-sm leading-relaxed text-muted md:block">Charts and scenario tables use the full page width, keeping the input and result panels compact.</p>
          </div>
          <div className={`grid items-stretch gap-5 ${breakdownHasChartAndTable ? "lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" : ""}`}>
            {hasErrors ? (
              <BreakdownShapePlaceholders shape={structuralShape} />
            ) : (
              <>
                {result.chart && <ResultChartView chart={result.chart} currency={currency} />}
                {result.table && <ResultTableView table={result.table} currency={currency} />}
              </>
            )}
          </div>
        </section>
      )}

      {schedules.map((schedule, index) => (
        <details key={schedule.caption} className="mt-5 rounded-2xl border border-line bg-white p-4 shadow-sm">
          <summary className="flex min-h-10 cursor-pointer items-center font-semibold text-fg">
            {schedule.caption} ({schedule.rows.length} rows)
          </summary>
          <button type="button" onClick={() => downloadTableCsv(schedule, currency, `${definition.id}-schedule-${index + 1}.csv`)} className="my-3 inline-flex h-10 items-center gap-1.5 rounded-lg border border-line-strong bg-white px-3 text-sm font-semibold text-muted hover:bg-ink-800 print:hidden">
            <Download aria-hidden className="size-4" /> Download full table
          </button>
          <div className="max-h-[32rem] overflow-auto">
            <ResultTableView table={schedule} currency={currency} />
          </div>
        </details>
      ))}
    </div>
  );
}
