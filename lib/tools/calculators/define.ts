import type { CalculatorDefinition, DateInput, RowsInput, ScalarInput, SelectInput, TextInput, TimeInput, ToolLink } from "../types";

export const select = (id: string, label: string, options: [string, string][], help?: string, extra: Partial<SelectInput> = {}): SelectInput => ({
  id, type: "select", label, help, defaultValue: options[0]![0], options: options.map(([value, text]) => ({ value, label: text })), ...extra,
});
export const date = (id: string, label: string, defaultValue: string, extra: Partial<DateInput> = {}): DateInput => ({ id, type: "date", label, defaultValue, ...extra });
export const time = (id: string, label: string, defaultValue: string): TimeInput => ({ id, type: "time", label, defaultValue });
export const textField = (id: string, label: string): TextInput => ({ id, type: "text", label, defaultValue: "", required: false });
export const rows = (id: string, label: string, rowLabel: string, columns: ScalarInput[], defaults: Record<string, string>[], extra: Partial<RowsInput> = {}): RowsInput => ({
  id, type: "rows", label, rowLabel, columns, defaultValue: JSON.stringify(defaults), ...extra,
});

export type ToolSpec = Pick<CalculatorDefinition, "id" | "category" | "title" | "shortTitle" | "description" | "keywords" | "icon" | "inputs" | "formula" | "diagram" | "popular" | "disclaimer" | "references"> & {
  explain: string;
  example: { title: string; steps: string[]; result: string };
  /** Text values that "Load example" applies on top of the defaults. */
  exampleValues?: Record<string, string>;
  howTo: string[];
  /** [heading, ...paragraphs] */
  sections: string[][];
  faq: [string, string][];
  related: CalculatorDefinition["relatedCalculators"];
  articles?: ToolLink[];
};

export function defineTool({ explain, example, exampleValues, howTo, sections, faq, related, articles = [], ...spec }: ToolSpec): CalculatorDefinition {
  return {
    ...spec,
    slug: spec.id,
    h1: spec.title,
    exampleValues: { ...Object.fromEntries(spec.inputs.map((input) => [input.id, input.defaultValue])), ...exampleValues },
    formulaExplanation: explain,
    workedExample: example,
    content: [
      { heading: "How to use this calculator", paragraphs: [], list: howTo },
      ...sections.map(([heading, ...paragraphs]) => ({ heading: heading!, paragraphs })),
    ],
    faq: faq.map(([question, answer]) => ({ question, answer })),
    relatedCalculators: related,
    relatedArticles: articles,
    lastReviewed: "2026-12-31",
    addedAt: "2026-12-31",
  };
}

export const article = (slug: string, label: string): ToolLink => ({ href: `/blog/${slug}`, label });
export const link = (href: string, label: string): ToolLink => ({ href, label });
