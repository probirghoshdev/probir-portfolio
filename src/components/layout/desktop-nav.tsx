"use client";

import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/content";

export function DesktopNav({ items }: { items: readonly NavItem[] }) {
  const active = useActiveSection(items.map((item) => item.href.replace(/^\/?#/, "")));

  return (
    <nav aria-label="Sections" className="hidden lg:block">
      <ul className="flex items-center gap-0.5">
        {items.map((item) => {
          const sectionId = item.href.replace(/^\/?#/, "");
          const isActive = active === sectionId;

          return (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "group flex items-baseline gap-1.5 px-3 py-2 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-mono text-[0.6rem] tracking-[0.1em] transition-colors",
                    isActive ? "text-accent" : "text-muted-foreground group-hover:text-foreground",
                  )}
                >
                  {item.index}
                </span>
                <span
                  className={cn(
                    "border-b border-transparent pb-0.5 transition-colors",
                    isActive && "border-accent",
                  )}
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
