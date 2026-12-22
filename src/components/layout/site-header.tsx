import Link from "next/link";

import { Container } from "@/components/common/container";
import { DesktopNav } from "@/components/layout/desktop-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { navigation, profile } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/#top"
          className="flex items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center border border-border font-mono text-[0.7rem] tracking-[0.08em]"
          >
            {profile.monogram}
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-medium">{profile.name}</span>
            <span className="mt-1 hidden label-mono text-muted-foreground sm:block">
              {profile.role}
            </span>
          </span>
        </Link>

        <DesktopNav items={navigation} />

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <MobileNav items={navigation} />
        </div>
      </Container>
    </header>
  );
}
