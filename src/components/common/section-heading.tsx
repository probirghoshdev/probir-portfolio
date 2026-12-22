import { cn } from "@/lib/utils";

export function SectionHeading({
  id,
  index,
  label,
  title,
  description,
  className,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div
      className={cn("flex flex-col gap-8 md:flex-row md:items-end md:justify-between", className)}
    >
      <div>
        <p className="label-mono text-muted-foreground">
          <span className="text-accent">{index}</span>
          <span aria-hidden="true" className="mx-2 text-muted-foreground">
            /
          </span>
          {label}
        </p>
        <h2
          id={id}
          className="mt-5 font-display text-[clamp(2.35rem,5vw,4.75rem)] leading-[0.95] text-balance-tight"
        >
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground md:text-right">
          {description}
        </p>
      ) : null}
    </div>
  );
}
