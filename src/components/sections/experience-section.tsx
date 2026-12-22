import { Container } from "@/components/common/container";
import { Reveal } from "@/components/common/reveal";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { experience } from "@/content/site";

export function ExperienceSection() {
  return (
    <Section id="experience" aria-labelledby="experience-heading">
      <Container>
        <SectionHeading
          id="experience-heading"
          index="03"
          label="Experience"
          title={experience.title}
        />

        <ol className="mt-14 border-t border-border">
          {experience.entries.map((entry) => (
            <li
              key={entry.role}
              className="grid gap-8 border-b border-border/60 py-10 md:grid-cols-12 md:gap-10"
            >
              <Reveal className="md:col-span-4">
                <p className="label-mono text-accent">{entry.duration}</p>
                <p className="mt-3 font-mono text-[0.8125rem] text-muted-foreground">
                  {entry.organisation}
                </p>
                {entry.supportHours?.length ? (
                  <div className="mt-6 border-t border-border/60 pt-4">
                    <p className="label-mono text-muted-foreground">Support sessions</p>
                    <ul className="mt-2 space-y-1 font-mono text-xs text-foreground/80">
                      {entry.supportHours.map((hours) => (
                        <li key={hours}>{hours}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </Reveal>

              <div className="md:col-span-8">
                <h3 className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.05] text-balance-tight">
                  {entry.role}
                </h3>

                {entry.highlights.length > 0 ? (
                  <ol className="mt-6 space-y-4 border-l border-border pl-6">
                    {entry.highlights.map((highlight, index) => (
                      <li key={highlight} className="flex gap-4">
                        <span className="font-mono text-[0.6875rem] text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <p className="text-sm leading-relaxed text-muted-foreground">{highlight}</p>
                      </li>
                    ))}
                  </ol>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
