import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProjectList } from "@/components/projects/project-list";
import type { Project } from "@/types/content";

const fixture: Project[] = [
  {
    id: "sample-project",
    slug: "sample-project",
    title: "Sample Project",
    summary: "A fixture project used to verify the populated Projects section.",
    year: "2026",
    role: "Full-Stack Developer",
    stack: ["Next.js", "PostgreSQL"],
    links: {
      live: "https://example.com/live",
      repo: "https://example.com/repo",
    },
  },
];

describe("ProjectList", () => {
  it("renders populated projects with metadata and safe external links", () => {
    render(<ProjectList projects={fixture} />);

    expect(screen.getByRole("heading", { name: "Sample Project" })).toBeInTheDocument();
    expect(screen.getByText(fixture[0].summary)).toBeInTheDocument();
    expect(screen.getByText("2026")).toBeInTheDocument();
    expect(screen.getByText("Full-Stack Developer")).toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByText("PostgreSQL")).toBeInTheDocument();

    const liveLink = screen.getByRole("link", { name: /Live/ });
    expect(liveLink).toHaveAttribute("href", "https://example.com/live");
    expect(liveLink).toHaveAttribute("target", "_blank");
    expect(liveLink).toHaveAttribute("rel", "noopener noreferrer");

    const repoLink = screen.getByRole("link", { name: /Source/ });
    expect(repoLink).toHaveAttribute("href", "https://example.com/repo");
  });
});
