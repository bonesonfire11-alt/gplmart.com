import fs from "node:fs";
import { zipSync, strToU8 } from "fflate";
import { hasProductAccess } from "@/lib/access-gate";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { getProduct, productFilePath } from "@/lib/products";
import { examples, completeFile } from "@/lib/playground/examples";

const MIME: Record<string, string> = {
  ".pdf": "application/pdf",
  ".md": "text/markdown; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

function contentType(file: string): string {
  return MIME[file.slice(file.lastIndexOf("."))] ?? "application/octet-stream";
}

function fileBuffer(fp: string): ArrayBuffer {
  const buf = fs.readFileSync(fp);
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
}

function fileBytes(fp: string): Uint8Array {
  const buf = fs.readFileSync(fp);
  return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
}

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  if (!(await hasProductAccess(slug))) {
    return Response.redirect(new URL(`/checkout?product=${encodeURIComponent(slug)}`, req.url), 303);
  }
  if (!rateLimit(`pdl:${clientIp(req.headers)}`, 30, 10 * 60_000)) return new Response("Too many requests", { status: 429 });

  const p = getProduct(slug);
  if (!p) return new Response("Not found", { status: 404 });

  // The Liquid bundle ships the whole playground library as one zip.
  if (p.liquidBundle) {
    const entries: Record<string, Uint8Array> = {};
    const readme = [
      "# GPLMart Shopify Liquid Code Bundle",
      "",
      `${examples.length} Liquid components - sections and snippets - each as a single self-contained`,
      "file with embedded {% stylesheet %} and {% javascript %} (OS 2.0 compatible).",
      "",
      "Install: Online Store > Themes > Edit code > add the .liquid file under sections/",
      "(or snippets/ for snippet-kind files), then add it in the theme editor.",
      "",
      "Files are named <component-id>.liquid. Component list:",
      ...examples.map((e) => `- ${e.id}.liquid - ${e.name} (${e.kind}, ${e.category})`),
      "",
      "License: GPL-3.0-or-later (GPLMart original). See gplmart.com/licensing",
      "",
    ].join("\n");
    entries["README.md"] = strToU8(readme);
    for (const ex of examples) {
      try {
        const files = ex.files(ex.defaults);
        entries[`${ex.id}.liquid`] = strToU8(completeFile(files));
        if (files.usage) entries[`${ex.id}-usage.txt`] = strToU8(files.usage);
      } catch {
        // Skip any example whose files() throws with empty defaults.
      }
    }
    const zipped = zipSync(entries, { level: 6 });
    return new Response(zipped, {
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="gplmart-liquid-bundle.zip"`,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "private, no-store",
      },
    });
  }

  const url = new URL(req.url);
  const single = url.searchParams.get("file");

  if (single) {
    if (!p.files.includes(single)) return new Response("Not found", { status: 404 });
    const fp = productFilePath(p.slug, single);
    if (!fp) return new Response("Product file missing", { status: 500 });
    return new Response(fileBuffer(fp), {
      headers: {
        "Content-Type": contentType(single),
        "Content-Disposition": `attachment; filename="${single.split("/").pop()}"`,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "private, no-store",
      },
    });
  }

  // Collect files from this product plus any bundled products.
  const slugs = [p.slug, ...(p.includes ?? []).filter((s) => getProduct(s))];
  const entries: Record<string, Uint8Array> = {};
  for (const s of slugs) {
    const item = getProduct(s)!;
    for (const rel of item.files) {
      const fp = productFilePath(s, rel);
      if (!fp) return new Response("Product file missing", { status: 500 });
      entries[`${s}/${rel}`] = fileBytes(fp);
    }
  }
  const zipped = zipSync(entries, { level: 6 });
  return new Response(zipped, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="gplmart-${p.slug}.zip"`,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store",
    },
  });
}
