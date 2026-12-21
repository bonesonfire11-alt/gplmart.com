/**
 * Size-appropriate article art. The image pipeline emits every JPG in two
 * widths (1200w editorial, 640w card) - this component serves the right one
 * per layout via srcSet instead of forcing desktop-sized files onto phones.
 * Plain img by design: files are pre-compressed at build time, so the
 * runtime optimizer would only add latency and platform quota cost.
 */
export function ResponsiveArt({
  src,
  alt,
  className,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const hasVariants = src.endsWith(".jpg");
  const small = hasVariants ? src.replace(/\.jpg$/, "-w640.jpg") : src;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={small}
      srcSet={hasVariants ? `${small} 640w, ${src} 1200w` : undefined}
      sizes={hasVariants ? sizes : undefined}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  );
}
