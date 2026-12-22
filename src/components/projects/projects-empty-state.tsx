export function ProjectsEmptyState() {
  return (
    <div className="mt-14 border border-border">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-3">
        <span className="label-mono text-muted-foreground">Index 05 / 00 entries</span>
        <span className="label-mono text-accent">Status / building</span>
      </div>
      <div className="px-6 py-16 md:px-10 md:py-24">
        <p className="font-display text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] text-balance-tight">
          Projects coming soon.
        </p>
        <p className="mt-7 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">
          New work will be added here as it is completed. Until then this section stays deliberately
          empty rather than showing placeholders.
        </p>
      </div>
    </div>
  );
}
