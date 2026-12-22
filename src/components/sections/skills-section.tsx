import { Fragment } from "react";
import { Container } from "@/components/common/container";
import { Reveal } from "@/components/common/reveal";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { skillGroups } from "@/content/site";

export function SkillsSection() {
  return (
    <Section id="skills" aria-labelledby="skills-heading">
      <Container>
        <SectionHeading
          id="skills-heading"
          index="02"
          label="Skills"
          title="Technical Skills"
          description="Core technologies, grouped by where they sit in the stack."
        />

        <Reveal className="mt-14">
          <ul className="border-t border-border">
            {skillGroups.map((group, index) => (
              <li
                key={group.id}
                className="flex flex-col gap-4 border-b border-border/60 py-7 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
              >
                <div className="flex items-baseline gap-5">
                  <span className="label-mono text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-[1.75rem] leading-none">{group.label}</h3>
                </div>
                <p className="flex flex-wrap items-center gap-x-4 gap-y-2 pl-10 font-mono text-[0.8125rem] text-muted-foreground sm:justify-end sm:pl-0">
                  {group.items.map((item, itemIndex) => (
                    <Fragment key={item}>
                      {itemIndex > 0 ? (
                        <span aria-hidden="true" className="text-muted-foreground">
                          /
                        </span>
                      ) : null}
                      <span className="text-foreground">{item}</span>
                    </Fragment>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}
