"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Download, RotateCcw, Sparkles } from "lucide-react";
import { parseCalculatorInputs, visibleCalculatorInputs } from "@/lib/tools/input-engine";
import { formatResultValue } from "@/lib/tools/format";
import type { CalculationResult, CalculatorInput, CalculatorRuntimeDefinition, ParsedInputValues, RawInputValues, ResultChart, ResultTable } from "@/lib/tools/types";

function defaultValues(definition: CalculatorRuntimeDefinition): RawInputValues {
  return Object.fromEntries(definition.inputs.map((input) => [input.id, input.defaultValue]));
}

function inputClasses(invalid: boolean): string {
  return `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-fg shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15 ${
    invalid ? "border-red-500" : "border-line-strong"
  }`;
}

function Field({
  input,
  value,
  error,
  onChange,
}: {
  input: CalculatorInput;
  value: string;
  error?: string;
  onChange: (id: string, value: string) => void;
}) {
  const helpId = `${input.id}-help`;
  const errorId = `${input.id}-error`;
  const describedBy = [input.help ? helpId : "", error ? errorId : ""].filter(Boolean).join(" ") || undefined;
  const common = {
    id: input.id,
    name: input.id,
    value,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: inputClasses(Boolean(error)),
  };

  return (
    <div className="min-w-0">
      <label htmlFor={input.id} className="block text-sm font-semibold text-fg">
        {input.label}
        {input.required === false && <span className="ml-1 font-normal text-subtle">(optional)</span>}
      </label>
      <div className="mt-1.5">
        {input.type === "select" ? (
          <select {...common} onChange={(event) => onChange(input.id, event.target.value)}>
            {input.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : input.type === "slider" ? (
          <div className="rounded-lg border border-line-strong bg-white px-3.5 py-3 shadow-sm">
            <div className="flex items-center gap-3">
              <input
                {...common}
                type="range"
                min={input.min}
                max={input.max}
                step={input.step}
                onChange={(event) => onChange(input.id, event.target.value)}
                className="min-w-0 flex-1 accent-accent"
              />
              <output htmlFor={input.id} className="w-16 text-right font-mono text-sm tabular-nums text-fg">
                {value}
              </output>
            </div>
          </div>
        ) : input.type === "date" ? (
          <input {...common} type="date" min={input.min} max={input.max} onChange={(event) => onChange(input.id, event.target.value)} />
        ) : (
          <input
            {...common}
            type="number"
            min={input.min}
            max={input.max}
            step={input.step}
            inputMode={input.inputMode ?? "decimal"}
            placeholder={input.placeholder}
            onChange={(event) => onChange(input.id, event.target.value)}
          />
        )}
      </div>
      {input.help && (
        <p id={helpId} className="mt-1.5 text-xs leading-relaxed text-subtle">
          {input.help}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-semibold leading-relaxed text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

function ResultTableView({ table, currency }: { table: ResultTable; currency: string }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-lg border border-line">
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
          {table.rows.map((row) => (
            <tr key={row.label} className="border-b border-line/60 last:border-0">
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
    <div className="mt-6 rounded-lg border border-line bg-white p-5">
      <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-subtle">{chart.title}</h3>
      <div role="img" aria-label={label} className="mt-4 space-y-3">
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
        <div className="mt-5 rounded-lg border border-line bg-white p-4">
          <SkeletonBar className="h-4 w-full" />
          <SkeletonBar className="mt-2 h-4 w-3/4" />
        </div>
      )}
      {shape.chart && (
        <div className="mt-6 rounded-lg border border-line bg-white p-5">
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
        <div className="mt-6 overflow-hidden rounded-lg border border-line bg-white">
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
  const [values, setValues] = useState<RawInputValues>(() => defaultValues(definition));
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

  const update = (id: string, value: string) => {
    setCopied(false);
    setValues((current) => ({ ...current, [id]: value }));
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

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <form className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6" onSubmit={(event) => event.preventDefault()}>
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight">Calculator</h2>
            <p className="mt-1 text-sm text-muted">Results update automatically as you type. Nothing is sent to a server.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={loadExample} className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong px-3 text-sm font-semibold text-muted transition hover:bg-ink-800 hover:text-fg">
              <Sparkles aria-hidden className="size-4" /> Example
            </button>
            <button type="button" onClick={reset} className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong px-3 text-sm font-semibold text-muted transition hover:bg-ink-800 hover:text-fg">
              <RotateCcw aria-hidden className="size-4" /> Reset
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {visibleInputs.map((input) => (
            <Field key={input.id} input={input} value={values[input.id] ?? ""} error={result.errors[input.id]} onChange={update} />
          ))}
        </div>
      </form>

      <section aria-labelledby="calculator-results-heading" className="min-w-0">
        <div className="rounded-2xl border border-line bg-ink-800/70 p-5 shadow-sm sm:p-6 lg:sticky lg:top-24">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Results</p>
              <h2 id="calculator-results-heading" className="mt-1 font-display text-2xl font-bold tracking-tight">
                Your calculation
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {result.table && !hasErrors && (
                <button
                  type="button"
                  onClick={exportCsv}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong bg-white px-3 text-sm font-semibold text-muted transition hover:bg-ink-800 hover:text-fg"
                >
                  <Download aria-hidden className="size-4" /> CSV
                </button>
              )}
              <button
                type="button"
                onClick={copyResults}
                disabled={hasErrors || result.results.length === 0}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent px-3 text-sm font-semibold text-white transition hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-50"
              >
                {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <div aria-live="polite" className="mt-5">
            {hasErrors ? (
              <div>
                <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-800">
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
                {result.results.map((item) => (
                  <div
                    key={item.label}
                    className={`rounded-lg border p-4 ${
                      item.primary
                        ? item.tone === "negative"
                          ? "border-red-200 bg-red-50"
                          : "border-accent/25 bg-accent/5"
                        : "border-line bg-white"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <dt className="text-sm font-semibold text-muted">{item.label}</dt>
                      <dd className={`${item.primary ? "font-display text-3xl" : "text-xl"} font-bold tabular-nums ${item.tone === "negative" ? "text-red-700" : item.tone === "positive" ? "text-emerald-700" : "text-fg"}`}>
                        {formatResultValue(item.value, currency)}
                      </dd>
                    </div>
                    {item.help && <p className="mt-1 text-xs leading-relaxed text-subtle">{item.help}</p>}
                  </div>
                ))}
              </dl>
            )}
          </div>

          {!hasErrors && result.note && <p className="mt-5 rounded-lg border border-line bg-white p-4 text-sm leading-relaxed text-muted">{result.note}</p>}
          {!hasErrors && result.chart && <ResultChartView chart={result.chart} currency={currency} />}
          {!hasErrors && result.table && <ResultTableView table={result.table} currency={currency} />}
        </div>
      </section>
    </div>
  );
}
