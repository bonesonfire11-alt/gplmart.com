import { Container } from "@/components/ui/container";

export function AuthCard({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <Container className="grid min-h-[70vh] justify-items-center py-8 sm:py-16 lg:items-center">
      <div className="w-full max-w-md rounded-2xl border border-line-strong bg-ink-900/70 p-5 shadow-card sm:p-8">
        <h1 className="font-display text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="mb-6 mt-2 text-sm text-muted">{subtitle}</p>
        {children}
      </div>
    </Container>
  );
}
