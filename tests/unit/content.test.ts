import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { about, experience, learning, profile, skillGroups, socialLinks } from "@/content/site";

describe("content guardrails", () => {
  it("ships with no projects so the empty state is the launch state", () => {
    expect(projects).toHaveLength(0);
  });

  it("only links to the two approved contact channels", () => {
    expect(socialLinks.map((link) => link.icon).sort()).toEqual(["github", "linkedin"]);
  });

  it("does not invent experience highlights", () => {
    for (const entry of experience.entries) {
      expect(entry.highlights).toEqual([]);
      expect(entry.role).toBe("Web Development Instructor");
      expect(entry.organisation).toBe("Programming Hero");
    }
  });

  it("does not invent learning entries", () => {
    expect(learning.items).toEqual([]);
  });

  it("keeps skills to the confirmed stack", () => {
    const items = skillGroups.flatMap((group) => group.items).sort();
    expect(items).toEqual([...profile.coreStack].sort());
  });

  it("does not expose an email or contact form", () => {
    const serialized = JSON.stringify({ profile, about, socialLinks });
    expect(serialized).not.toMatch(/mailto:/);
    expect(serialized).not.toContain("@");
  });
});
