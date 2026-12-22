import { ArrowDown, ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

type ButtonLinkProps = React.ComponentProps<"a"> & {
  variant?: "primary" | "secondary";
};

export function ButtonLink({
  className,
  variant = "primary",
  children,
  target,
  ...props
}: ButtonLinkProps) {
  const isExternal = target === "_blank";
  const Icon = isExternal ? ArrowUpRight : ArrowDown;

  return (
    <a
      target={target}
      className={cn(
        "inline-flex h-11 items-center gap-2 border px-5 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
        variant === "primary"
          ? "border-accent bg-accent text-accent-foreground hover:border-accent-hover hover:bg-accent-hover"
          : "border-border text-foreground hover:border-foreground/40 hover:bg-muted",
        className,
      )}
      {...props}
    >
      {children}
      <Icon aria-hidden="true" className="size-4" />
      {isExternal ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}
