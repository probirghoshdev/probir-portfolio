import { projects } from "@/content/projects";
import type { Project } from "@/types/content";

export function getProjects(source: readonly Project[] = projects): Project[] {
  return [...source].sort((a, b) => {
    if (Boolean(a.featured) !== Boolean(b.featured)) {
      return a.featured ? -1 : 1;
    }

    const orderA = a.order ?? Number.MAX_SAFE_INTEGER;
    const orderB = b.order ?? Number.MAX_SAFE_INTEGER;

    if (orderA !== orderB) {
      return orderA - orderB;
    }

    return b.year.localeCompare(a.year);
  });
}

export function hasProjects(source: readonly Project[] = projects): boolean {
  return source.length > 0;
}
