import { absoluteUrl } from "./site";

/** Primary + related keyword set used across page metadata and structured data. */
export const SEO_KEYWORDS = [
  "software reviews",
  "ai tools comparison",
  "best vpn 2026",
  "ai video generators",
  "web hosting reviews",
  "best antivirus software",
  "chatgpt vs claude",
  "streaming services compared",
  "best ai coding assistant",
  "tech guides",
  "software roundups",
  "productivity apps ranked",
  "video editing software comparison",
  "password manager reviews",
  "best free ai tools",
] as const;

const orgBase = {
  "@type": "Organization" as const,
  "@id": absoluteUrl("/#org"),
  name: "GPLMart",
  url: absoluteUrl("/"),
  logo: {
    "@type": "ImageObject",
    url: absoluteUrl("/img/logo.png"),
    width: 512,
    height: 449,
  },
  legalName: "Hexkey Infotech Private Limited",
  description:
    "GPLMart is an independent technology publication operated by Hexkey Infotech Private Limited for US and international readers - long-form software reviews, AI tool comparisons, ranked roundups and practical guides - plus a store of original digital products.",
  identifier: {
    "@type": "PropertyValue",
    name: "Corporate Identification Number",
    value: "U72900PB2019PTC049013",
  },
  email: "info@gplmart.com",
  address: {
      "@type": "PostalAddress",
      streetAddress: "House No 1001, Phase 4, Sector 59",
      addressLocality: "S.A.S. Nagar, Mohali",
      addressRegion: "Punjab",
      postalCode: "160059",
      addressCountry: "IN",
    },
};

export function orgJsonLd() {
  return orgBase;
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: "GPLMart",
    url: absoluteUrl("/"),
    publisher: { "@id": absoluteUrl("/#org") },
    inLanguage: "en",
  };
}

export function storeJsonLd() {
  return {
    "@type": "Store",
    name: "GPLMart",
    url: absoluteUrl("/"),
    description:
      "The complete Shopify Liquid bundle, AI skill packs, ebooks, spreadsheets, swipe files and template kits - each original digital product priced individually, with no subscription.",
    brand: { "@type": "Brand", name: "GPLMart" },
  };
}

/** Product schema for an individual catalog item page (/products/[slug]). */
export function catalogProductJsonLd(input: {
  slug: string;
  title: string;
  description: string;
  priceUsdCents?: number;
}) {
  const price = input.priceUsdCents ? (input.priceUsdCents / 100).toFixed(2) : undefined;
  return {
    "@type": "Product",
    name: input.title,
    description: input.description,
    brand: { "@type": "Brand", name: "GPLMart" },
    url: absoluteUrl(`/products/${input.slug}`),
    offers: price
      ? {
          "@type": "Offer",
          price,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: absoluteUrl(`/products/${input.slug}`),
          eligibleRegion: "US",
        }
      : undefined,
  };
}

export function faqJsonLd(faqs: readonly { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: readonly { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.url),
    })),
  };
}

export function codeJsonLd(input: {
  id: string;
  name: string;
  description: string;
  kind: "section" | "snippet";
  /** Pass only for publicly viewable source - omit for members-only snippets so paid code never ships in page HTML. */
  code?: string;
}) {
  return {
    "@type": "SoftwareSourceCode",
    name: `${input.name} - Shopify Liquid ${input.kind}`,
    description: input.description,
    programmingLanguage: ["Liquid", "HTML", "CSS", "JavaScript"],
    codeRepository: absoluteUrl(`/snippets/${input.id}`),
    url: absoluteUrl(`/snippets/${input.id}`),
    ...(input.code ? { text: input.code.slice(0, 4000) } : {}),
    author: { "@id": absoluteUrl("/#org") },
    license: absoluteUrl("/licensing"),
    codeSampleType: input.kind === "section" ? "full (compilable) solution" : "code snippet",
  };
}

export function collectionJsonLd(items: readonly { name: string; url: string }[]) {
  return {
    "@type": "ItemList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: absoluteUrl(it.url),
    })),
  };
}

/** Renders one or more JSON-LD objects as a single script tag payload. */
export function jsonLdPayload(...schemas: Record<string, unknown>[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": schemas })
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
