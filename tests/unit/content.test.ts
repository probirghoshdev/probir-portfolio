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

  it("publishes only the verified Programming Hero experience", () => {
    const entry = experience.entries[0];

    expect(experience.entries).toHaveLength(1);
    expect(entry.role).toBe("Web Development Instructor");
    expect(entry.organisation).toBe("Programming Hero");
    expect(entry.duration).toBe("3+ years");
    expect(entry.supportHours).toEqual(["11:00 AM–1:00 PM", "9:00 PM–11:00 PM"]);
    expect(entry.highlights).toEqual([
      "Conducted dedicated student support sessions to guide learners, answer technical questions, and help students overcome learning challenges.",
      "Assisted students with web development and coding problems during live sessions through practical, hands-on explanations.",
      "Reviewed student assignments and provided constructive feedback to improve code quality and problem-solving skills.",
      "Conducted end-of-course mock interviews to help students prepare for technical interviews and evaluate their understanding.",
      "Maintained regular communication with students, particularly those falling behind, to support their learning progress.",
      "Worked across approximately 7 student batches, each with nearly 5,000 enrolled learners.",
    ]);
  });

  it("does not inflate batch enrollment into direct student reach", () => {
    const serialized = JSON.stringify(experience);

    expect(serialized).not.toMatch(/35,000|35000|35k/i);
    expect(serialized).not.toMatch(/taught all|mentored all|reached all/i);
  });

  it("publishes only the confirmed learning focus areas", () => {
    expect(learning.title).toBe("Learning Journey");
    expect(learning.subtitle).toBe("Current learning focus");
    expect(learning.items).toEqual([
      {
        title: "Advanced TypeScript",
        note: "Advanced types, generics, type safety, and maintainable code.",
      },
      {
        title: "Next.js App Router",
        note: "App Router, Server Components, and modern full-stack development.",
      },
      {
        title: "Backend Architecture",
        note: "Node.js, Express.js, REST API design, and scalable backend development.",
      },
      {
        title: "Database Engineering",
        note: "PostgreSQL, relational database design, normalization, and query optimization.",
      },
      {
        title: "ORM & Data Access",
        note: "Prisma ORM and Drizzle ORM, database querying, schema management, and type-safe data access.",
      },
      {
        title: "Authentication & Authorization",
        note: "Secure authentication workflows and access control.",
      },
    ]);
  });

  it("does not present learning topics as expertise or credentials", () => {
    const serialized = JSON.stringify(learning);

    expect(serialized).not.toMatch(/mastery|expert|certified|certification/i);
  });

  it("keeps skills to the confirmed stack", () => {
    const items = skillGroups.flatMap((group) => group.items).sort();
    expect(items).toEqual([...profile.coreStack].sort());
  });

  it("keeps Drizzle ORM in Learning Journey and out of professional skills", () => {
    const learningContent = JSON.stringify(learning);
    const skillContent = JSON.stringify([...profile.coreStack, ...skillGroups]);

    expect(learningContent).toContain("Drizzle ORM");
    expect(skillContent).not.toContain("Drizzle ORM");
  });

  it("does not expose an email or contact form", () => {
    const serialized = JSON.stringify({ profile, about, socialLinks });
    expect(serialized).not.toMatch(/mailto:/);
    expect(serialized).not.toContain("@");
  });
});
