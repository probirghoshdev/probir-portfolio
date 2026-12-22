import { cn } from "@/lib/utils";

export function Section({
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & { id: string }) {
  return (
    <section
      className={cn(
        "scroll-mt-20 border-t border-border/60 py-[clamp(4.5rem,8vw,8.5rem)]",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
