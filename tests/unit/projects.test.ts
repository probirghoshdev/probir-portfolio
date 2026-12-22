import { describe, expect, it } from "vitest";
import { getProjects, hasProjects } from "@/lib/projects";
import type { Project } from "@/types/content";

const fixture: Project[] = [
  {
    id: "later",
    title: "Later",
    summary: "Second by year.",
    year: "2024",
    role: "Developer",
    stack: ["TypeScript"],
  },
  {
    id: "ordered",
    title: "Ordered",
    summary: "Explicit order wins.",
    year: "2023",
    role: "Developer",
    stack: ["React"],
    order: 1,
  },
  {
    id: "featured",
    title: "Featured",
    summary: "Featured always comes first.",
    year: "2022",
    role: "Developer",
    stack: ["Next.js"],
    featured: true,
  },
];

describe("getProjects", () => {
  it("returns an empty list while no projects are published", () => {
    expect(getProjects([])).toEqual([]);
    expect(hasProjects([])).toBe(false);
  });

  it("does not mutate the source array", () => {
    const source = [...fixture];
    getProjects(source);
    expect(source.map((project) => project.id)).toEqual(["later", "ordered", "featured"]);
  });

  it("sorts featured first, then by explicit order, then newest year", () => {
    expect(getProjects(fixture).map((project) => project.id)).toEqual([
      "featured",
      "ordered",
      "later",
    ]);
  });
});
