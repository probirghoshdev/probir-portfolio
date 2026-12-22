import { Container } from "@/components/common/container";
import { Reveal } from "@/components/common/reveal";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { about } from "@/content/site";

export function AboutSection() {
  return (
    <Section id="about" aria-labelledby="about-heading">
      <Container>
        <SectionHeading id="about-heading" index="01" label="About" title={about.title} />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <p className="max-w-[62ch] text-[1.125rem] leading-[1.7]">{about.intro}</p>
            <div className="mt-6 max-w-[62ch] space-y-5 text-[1rem] leading-[1.75] text-muted-foreground">
              {about.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:pl-8">
            <dl className="border-t border-border">
              {about.ledger.map((entry) => (
                <div key={entry.label} className="border-b border-border/60 py-4">
                  <dt className="label-mono text-muted-foreground">{entry.label}</dt>
                  <dd className="mt-2 text-sm">{entry.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
