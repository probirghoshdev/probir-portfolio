import { ProjectCard } from "@/components/projects/project-card";
import type { Project } from "@/types/content";

export function ProjectList({ projects }: { projects: readonly Project[] }) {
  return (
    <ul className="mt-14 border-t border-border">
      {projects.map((project) => (
        <li key={project.id}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
