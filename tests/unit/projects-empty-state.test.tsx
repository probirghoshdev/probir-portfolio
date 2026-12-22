import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProjectsEmptyState } from "@/components/projects/projects-empty-state";

describe("ProjectsEmptyState", () => {
  it("renders the designed empty state without placeholder projects", () => {
    render(<ProjectsEmptyState />);

    expect(screen.getByText("Projects coming soon.")).toBeTruthy();
    expect(screen.getByText("Index 05 / 00 entries")).toBeTruthy();
  });
});
