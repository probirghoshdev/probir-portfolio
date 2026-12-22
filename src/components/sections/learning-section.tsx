import { Container } from "@/components/common/container";
import { Reveal } from "@/components/common/reveal";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { learning } from "@/content/site";

export function LearningSection() {
  return (
    <Section id="learning" aria-labelledby="learning-heading">
      <Container>
        <SectionHeading
          id="learning-heading"
          index="04"
          label="Learning"
          title={learning.title}
          description={learning.subtitle}
        />

        {learning.items.length > 0 ? (
          <ul className="mt-14 border-t border-border">
            {learning.items.map((item, index) => (
              <li
                key={item.title}
                className="grid gap-4 border-b border-border/60 py-8 md:grid-cols-12 md:items-baseline md:gap-10"
              >
                <span className="label-mono text-muted-foreground md:col-span-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-[1.5rem] leading-tight md:col-span-4">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground md:col-span-7">
                  {item.note}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <Reveal className="mt-14 border-t border-border pt-10">
            <p className="max-w-[26ch] font-display text-[clamp(1.75rem,4vw,3rem)] leading-[1.02] text-balance-tight text-muted-foreground">
              Learning notes coming soon.
            </p>
            <p className="mt-5 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">
              Current learning focus will be added here when it is ready.
            </p>
          </Reveal>
        )}
      </Container>
    </Section>
  );
}
