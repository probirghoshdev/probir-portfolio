import { Container } from "@/components/common/container";
import { ProjectsEmptyState } from "@/components/projects/projects-empty-state";
import { ProjectList } from "@/components/projects/project-list";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { getProjects } from "@/lib/projects";

export function ProjectsSection() {
  const projects = getProjects();

  return (
    <Section id="projects">
      <Container>
        <SectionHeading
          index="05"
          label="Projects"
          title="Projects"
          description="A place held for work as it ships."
        />
        {projects.length > 0 ? <ProjectList projects={projects} /> : <ProjectsEmptyState />}
      </Container>
    </Section>
  );
}
