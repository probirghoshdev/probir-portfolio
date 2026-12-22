"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

import { SocialLink } from "@/components/common/social-link";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { socialLinks } from "@/content/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/content";

export function MobileNav({ items }: { items: readonly NavItem[] }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(items.map((item) => item.href.replace(/^\/?#/, "")));

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center border border-border text-muted-foreground transition-colors outline-none hover:border-foreground/40 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/40 lg:hidden"
            aria-label="Open navigation"
          />
        }
      >
        <Menu aria-hidden="true" className="size-4" />
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="w-[min(88vw,24rem)] gap-0 overflow-y-auto rounded-none border-l border-border bg-background p-0 sm:max-w-sm"
      >
        <SheetHeader className="border-b border-border px-6 pt-6 pb-5">
          <SheetTitle className="font-display text-3xl font-normal tracking-[-0.02em]">
            Sections
          </SheetTitle>
          <SheetDescription className="sr-only">Jump to a section of the page</SheetDescription>
        </SheetHeader>
        <SheetClose
          render={
            <button
              type="button"
              aria-label="Close navigation"
              className="absolute top-4 right-4 inline-flex size-11 items-center justify-center border border-border text-muted-foreground transition-colors outline-none hover:border-foreground/40 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/40"
            />
          }
        >
          <X aria-hidden="true" className="size-4" />
        </SheetClose>
        <nav aria-label="Sections" className="px-6 py-2">
          <ul className="flex flex-col">
            {items.map((item) => {
              const sectionId = item.href.replace(/^\/?#/, "");
              const isActive = active === sectionId;

              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "flex min-h-14 items-baseline gap-4 border-b border-border/60 py-4 transition-colors outline-none focus-visible:text-accent",
                      isActive ? "text-foreground" : "text-foreground/80 hover:text-accent",
                    )}
                  >
                    <span className="font-mono text-[0.65rem] tracking-[0.12em] text-accent">
                      {item.index}
                    </span>
                    <span className="font-display text-2xl leading-none">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="mt-auto border-t border-border px-6 py-4">
          <ul className="flex flex-col">
            {socialLinks.map((link) => (
              <li key={link.href}>
                <SocialLink link={link} className="min-h-11 w-full justify-between" />
              </li>
            ))}
          </ul>
        </div>
      </SheetContent>
    </Sheet>
  );
}
