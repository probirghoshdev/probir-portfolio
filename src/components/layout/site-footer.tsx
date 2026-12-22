import { Container } from "@/components/common/container";
import { SocialLink } from "@/components/common/social-link";
import { navigation, profile, socialLinks } from "@/content/site";

const currentYear = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-12">
      <Container>
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center border border-border font-mono text-[0.7rem] tracking-[0.08em]">
                {profile.monogram}
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-sm font-medium">{profile.name}</span>
                <span className="mt-1 label-mono text-muted-foreground">{profile.role}</span>
              </span>
            </div>

            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <ul className="flex flex-col gap-2">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <SocialLink link={link} className="min-h-11" />
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono">
              © {currentYear} {profile.name}
            </p>
            <p className="font-mono">
              Built with Next.js, TypeScript, Tailwind CSS, Motion, and shadcn/ui.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
