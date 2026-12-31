import { Plus, Trash2 } from "lucide-react";
import { inputLabel, parseRows, visibleColumns } from "@/lib/tools/input-engine";
import type { CalculatorInput, MeasurementSystem, RawInputValues, RowsInput, ScalarInput } from "@/lib/tools/types";

function inputClasses(invalid: boolean): string {
  return `w-full min-w-0 rounded-lg border bg-white px-3.5 py-2.5 text-sm text-fg shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15 ${invalid ? "border-red-500" : "border-line-strong"}`;
}

export function Field({
  input,
  id = input.id,
  value,
  error,
  system,
  onChange,
}: {
  input: ScalarInput;
  id?: string;
  value: string;
  error?: string;
  system: MeasurementSystem;
  onChange: (value: string) => void;
}) {
  const helpId = `${id}-help`;
  const errorId = `${id}-error`;
  const common = {
    id,
    name: id,
    value,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": [input.help ? helpId : "", error ? errorId : ""].filter(Boolean).join(" ") || undefined,
    className: inputClasses(Boolean(error)),
  };

  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-sm font-semibold text-fg">
        {inputLabel(input, system)}
        {input.required === false && <span className="ml-1 font-normal text-subtle">(optional)</span>}
      </label>
      <div className="mt-1.5">
        {input.type === "select" ? (
          <select {...common} onChange={(event) => onChange(event.target.value)}>
            {input.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : input.type === "slider" ? (
          <div className="rounded-lg border border-line-strong bg-white px-3.5 py-3 shadow-sm">
            <div className="flex items-center gap-3">
              <input {...common} type="range" min={input.min} max={input.max} step={input.step} onChange={(event) => onChange(event.target.value)} className="min-w-0 flex-1 accent-accent" />
              <output htmlFor={id} className="w-16 text-right font-mono text-sm tabular-nums text-fg">
                {value}
              </output>
            </div>
          </div>
        ) : input.type === "date" ? (
          <input {...common} type="date" min={input.min} max={input.max} onChange={(event) => onChange(event.target.value)} />
        ) : input.type === "time" || input.type === "text" ? (
          <input {...common} type={input.type} maxLength={input.type === "text" ? 60 : undefined} onChange={(event) => onChange(event.target.value)} />
        ) : (
          <input
            {...common}
            type="number"
            min={input.min}
            max={input.max}
            step="any"
            inputMode={input.inputMode ?? "decimal"}
            placeholder={input.placeholder}
            onChange={(event) => onChange(event.target.value)}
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

export function RowsField({
  input,
  value,
  errors,
  raw,
  inputs,
  system,
  onChange,
}: {
  input: RowsInput;
  value: string;
  errors: Record<string, string>;
  raw: RawInputValues;
  inputs: CalculatorInput[];
  system: MeasurementSystem;
  onChange: (value: string) => void;
}) {
  const rows = parseRows(value);
  const save = (next: RawInputValues[]) => onChange(JSON.stringify(next));
  const name = input.rowLabel.toLowerCase();

  return (
    <div className="min-w-0 space-y-3 sm:col-span-2">
      <p className="text-sm font-semibold text-fg">{input.label}</p>
      {input.help && <p className="text-xs leading-relaxed text-subtle">{input.help}</p>}
      {rows.map((row, index) => (
        <fieldset key={index} className="min-w-0 rounded-xl border border-line bg-ink-800/40 p-3">
          <legend className="px-1 text-xs font-bold uppercase tracking-wider text-subtle">
            {input.rowLabel} {index + 1}
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {visibleColumns(input, row, raw, inputs).map((column) => (
              <Field
                key={column.id}
                id={`${input.id}-${index}-${column.id}`}
                input={column}
                value={row[column.id] ?? ""}
                error={errors[`${input.id}.${index}.${column.id}`]}
                system={system}
                onChange={(next) => save(rows.map((item, i) => (i === index ? { ...item, [column.id]: next } : item)))}
              />
            ))}
          </div>
          {rows.length > (input.minRows ?? 1) && (
            <button type="button" onClick={() => save(rows.filter((_, i) => i !== index))} aria-label={`Remove ${name} ${index + 1}`} className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-muted hover:text-red-700 print:hidden">
              <Trash2 aria-hidden className="size-4" /> Remove
            </button>
          )}
        </fieldset>
      ))}
      {rows.length < (input.maxRows ?? 20) && (
        <button type="button" onClick={() => save([...rows, { ...(rows.at(-1) ?? {}) }])} className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-accent/20 bg-accent/5 px-3 text-sm font-semibold text-accent hover:bg-accent/10 print:hidden">
          <Plus aria-hidden className="size-4" /> Add {name}
        </button>
      )}
      {errors[input.id] && rows.length === 0 && (
        <p role="alert" className="text-xs font-semibold text-red-700">
          {errors[input.id]}
        </p>
      )}
    </div>
  );
}
