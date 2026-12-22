import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import type { Project } from "@/types/content";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="grid gap-6 border-b border-border/60 py-10 md:grid-cols-12 md:gap-10">
      <div className="md:col-span-3">
        <p className="label-mono text-muted-foreground">{project.year}</p>
        <p className="mt-2 font-mono text-[0.8125rem] text-accent">{project.role}</p>
      </div>

      <div className="md:col-span-9">
        <h3 className="font-display text-[clamp(1.5rem,2.5vw,2.25rem)] leading-tight text-balance-tight">
          {project.title}
        </h3>
        <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>

        <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[0.75rem] text-muted-foreground">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {project.image ? (
          <div className="relative mt-7 aspect-[16/10] overflow-hidden border border-border">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-cover"
            />
          </div>
        ) : null}

        {project.links?.live || project.links?.repo ? (
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            {project.links.live ? (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-border underline-offset-4 hover:decoration-accent"
              >
                Live
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
            {project.links.repo ? (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-border underline-offset-4 hover:decoration-accent"
              >
                Source
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
