import { Fragment } from "react";
import { Container } from "@/components/common/container";
import { ButtonLink } from "@/components/common/button-link";
import { profile, socialLinks } from "@/content/site";

const linkedin = socialLinks.find((link) => link.icon === "linkedin");
const github = socialLinks.find((link) => link.icon === "github");

export function HeroSection() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative">
      <Container className="pt-[clamp(3.5rem,8vw,7rem)] pb-[clamp(3rem,6vw,5.5rem)]">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="rise label-mono text-accent">{profile.role}</p>
            <h1
              id="hero-title"
              className="rise rise-late mt-6 font-display text-[clamp(4rem,10vw,9.5rem)] leading-[0.92] text-balance-tight"
            >
              {profile.name.split(" ").map((part, index, parts) => (
                <Fragment key={part}>
                  {index > 0 ? <br /> : null}
                  {part}
                  {index === parts.length - 1 ? <span className="text-accent">.</span> : null}
                </Fragment>
              ))}
            </h1>
            <p className="rise rise-later mt-9 max-w-[52ch] text-[1.0625rem] leading-[1.75] text-muted-foreground">
              {profile.statement}
            </p>
            <div className="rise rise-later mt-10 flex flex-wrap items-center gap-3">
              <ButtonLink href="#experience">View experience</ButtonLink>
              {linkedin ? (
                <ButtonLink
                  href={linkedin.href}
                  variant="secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Connect on LinkedIn
                </ButtonLink>
              ) : null}
            </div>
            {github ? (
              <p className="mt-8 font-mono text-xs text-muted-foreground">
                GitHub /{" "}
                <a
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {github.handle}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            ) : null}
          </div>

          <aside className="lg:col-span-5 lg:pt-3">
            <dl className="border-t border-border">
              <div className="border-b border-border/60 py-5">
                <dt className="label-mono text-muted-foreground">Experience</dt>
                <dd className="mt-2 text-sm leading-relaxed">
                  3+ years instructing at Programming Hero
                </dd>
              </div>
              <div className="border-b border-border/60 py-5">
                <dt className="label-mono text-muted-foreground">Role</dt>
                <dd className="mt-2 text-sm leading-relaxed">Web Development Instructor</dd>
              </div>
              <div className="border-b border-border/60 py-5">
                <dt className="label-mono text-muted-foreground">Core stack</dt>
                <dd className="mt-3 flex flex-wrap gap-x-3 gap-y-2 font-mono text-[0.8125rem] leading-none">
                  {profile.coreStack.map((item) => (
                    <span
                      key={item}
                      className="border border-border px-2 py-1 text-muted-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </Container>
    </section>
  );
}
