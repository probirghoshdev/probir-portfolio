import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-[70vh] flex-col justify-center border-t border-border/60"
    >
      <div className="mx-auto w-full max-w-[1320px] px-[clamp(1.25rem,4vw,4rem)] py-24">
        <p className="label-mono text-accent">Error / 404</p>
        <h1 className="mt-6 font-display text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] text-balance-tight">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-6 max-w-[46ch] text-sm leading-relaxed text-muted-foreground">
          The address you followed isn&apos;t part of this site.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex h-11 items-center border border-border px-5 text-sm transition-colors hover:border-foreground/40 hover:bg-muted"
        >
          Back to the homepage
        </Link>
      </div>
    </main>
  );
}
