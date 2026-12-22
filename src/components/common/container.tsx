import { cn } from "@/lib/utils";

export function Container({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1320px] px-[clamp(1.25rem,4vw,4rem)]", className)}
      {...props}
    >
      {children}
    </div>
  );
}
