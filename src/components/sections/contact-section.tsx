import { BrandIcon } from "@/components/common/brand-icon";
import { Container } from "@/components/common/container";
import { Reveal } from "@/components/common/reveal";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { socialLinks } from "@/content/site";
import { ArrowUpRight } from "lucide-react";

export function ContactSection() {
  return (
    <Section id="contact" aria-labelledby="contact-heading">
      <Container>
        <SectionHeading
          id="contact-heading"
          index="06"
          label="Contact"
          title="Let's Connect."
          description="Find me on LinkedIn or explore my code on GitHub."
        />

        <ul className="mt-14 border-t border-border">
          {socialLinks.map((link) => (
            <li key={link.href} className="border-b border-border/60">
              <Reveal>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-6 py-8 transition-colors outline-none hover:text-accent focus-visible:text-accent"
                >
                  <span className="flex items-baseline gap-4">
                    <BrandIcon
                      name={link.icon}
                      className="size-5 translate-y-0.5 text-muted-foreground transition-colors group-hover:text-accent"
                    />
                    <span className="font-display text-[clamp(1.75rem,4vw,3rem)] leading-none">
                      {link.label}
                    </span>
                    <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
                      {link.handle}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
                  />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
