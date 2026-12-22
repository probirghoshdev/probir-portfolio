import { ArrowUpRight } from "lucide-react";

import { BrandIcon } from "@/components/common/brand-icon";
import { cn } from "@/lib/utils";
import type { SocialLink as SocialLinkType } from "@/types/content";

export function SocialLink({ link, className }: { link: SocialLinkType; className?: string }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50",
        className,
      )}
    >
      <BrandIcon name={link.icon} className="size-3.5" />
      <span>{link.label}</span>
      <span className="font-mono text-xs text-muted-foreground transition-colors group-hover:text-accent">
        /
      </span>
      <span className="font-mono text-xs">{link.handle}</span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
