import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("portfolio", () => {
  test("renders all required sections and the projects empty state", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1, name: /Probir Ghosh/ })).toBeVisible();
    await expect(page.getByRole("heading", { name: "About Me" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Technical Skills" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Professional Experience" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Learning Journey" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Projects", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Let's Connect." })).toBeVisible();

    await expect(page.getByText("Projects coming soon.")).toBeVisible();
    await expect(page.getByText("Index 05 / 00 entries")).toBeVisible();
    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);

    const contact = page.locator("#contact");
    await expect(
      contact.locator('a[href="https://linkedin.com/in/probirghoshdev/"]'),
    ).toBeVisible();
    await expect(contact.locator('a[href="https://github.com/probirghoshdev"]')).toBeVisible();
  });

  test("renders the verified Programming Hero experience without inflated reach claims", async ({
    page,
  }) => {
    await page.goto("/");

    const experience = page.locator("#experience");

    await expect(
      experience.getByRole("heading", { name: "Web Development Instructor" }),
    ).toBeVisible();
    await expect(experience.getByText("Programming Hero", { exact: true })).toBeVisible();
    await expect(experience.getByText("3+ years", { exact: true })).toBeVisible();
    await expect(experience.getByText("11:00 AM–1:00 PM")).toBeVisible();
    await expect(experience.getByText("9:00 PM–11:00 PM")).toBeVisible();
    await expect(
      experience.getByText(
        "Conducted dedicated student support sessions to guide learners, answer technical questions, and help students overcome learning challenges.",
      ),
    ).toBeVisible();
    await expect(
      experience.getByText(
        "Worked across approximately 7 student batches, each with nearly 5,000 enrolled learners.",
      ),
    ).toBeVisible();
    await expect(experience).not.toContainText("35,000");
  });

  test("experience content remains readable without horizontal overflow across widths", async ({
    page,
  }) => {
    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");

      const experience = page.locator("#experience");
      await experience.scrollIntoViewIfNeeded();

      await expect(
        experience.getByRole("heading", { name: "Web Development Instructor" }),
      ).toBeVisible();
      await expect(experience.getByText("11:00 AM–1:00 PM")).toBeVisible();
      await expect(
        experience.getByText(
          "Worked across approximately 7 student batches, each with nearly 5,000 enrolled learners.",
        ),
      ).toBeVisible();

      const hasHorizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(hasHorizontalOverflow).toBe(false);
    }
  });

  test("renders the confirmed learning focus areas without mastery claims", async ({ page }) => {
    const learningItems = [
      ["Advanced TypeScript", "Advanced types, generics, type safety, and maintainable code."],
      ["Next.js App Router", "App Router, Server Components, and modern full-stack development."],
      [
        "Backend Architecture",
        "Node.js, Express.js, REST API design, and scalable backend development.",
      ],
      [
        "Database Engineering",
        "PostgreSQL, relational database design, normalization, and query optimization.",
      ],
      [
        "ORM & Data Access",
        "Prisma ORM and Drizzle ORM, database querying, schema management, and type-safe data access.",
      ],
      ["Authentication & Authorization", "Secure authentication workflows and access control."],
    ] as const;

    await page.goto("/");

    const learning = page.locator("#learning");

    await expect(learning.getByRole("heading", { name: "Learning Journey" })).toBeVisible();
    await expect(learning.getByText("Current learning focus")).toBeVisible();
    await expect(learning.getByText("Learning notes coming soon.")).toHaveCount(0);
    await expect(learning).not.toContainText(/mastery|expert|certified|certification/i);

    for (const [title, note] of learningItems) {
      await expect(learning.getByRole("heading", { name: title })).toBeVisible();
      await expect(learning.getByText(note)).toBeVisible();
    }

    const skills = page.locator("#skills");
    await expect(skills).not.toContainText("Drizzle");
    await expect(learning).toContainText("Drizzle");
  });

  test("learning content remains readable without horizontal overflow across widths", async ({
    page,
  }) => {
    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");

      const learning = page.locator("#learning");
      await learning.scrollIntoViewIfNeeded();

      await expect(
        learning.getByRole("heading", { name: "Authentication & Authorization" }),
      ).toBeVisible();
      await expect(
        learning.getByText(
          "Prisma ORM and Drizzle ORM, database querying, schema management, and type-safe data access.",
        ),
      ).toBeVisible();

      const hasHorizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(hasHorizontalOverflow).toBe(false);
    }
  });

  test("theme toggle switches themes and persists the choice", async ({ page }) => {
    await page.goto("/");

    const html = page.locator("html");
    await expect(html).toHaveClass(/dark/);

    await page.getByRole("button", { name: "Switch to light theme" }).click();
    await expect(html).not.toHaveClass(/dark/);

    await page.reload();
    await expect(html).not.toHaveClass(/dark/);

    await page.getByRole("button", { name: "Switch to dark theme" }).click();
    await expect(html).toHaveClass(/dark/);

    await page.reload();
    await expect(html).toHaveClass(/dark/);
  });

  test("mobile navigation opens, navigates, and closes", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    await page.getByRole("button", { name: "Open navigation" }).click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    await dialog.getByRole("link", { name: "About" }).click();
    await expect(dialog).toBeHidden();
    await expect(page.locator("#about")).toBeInViewport();

    await page.getByRole("button", { name: "Open navigation" }).click();
    await expect(dialog).toBeVisible();

    await page.getByRole("button", { name: "Close navigation" }).click();
    await expect(dialog).toBeHidden();
  });

  test("desktop anchor navigation lands below the sticky header", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    await page
      .getByRole("navigation", { name: "Sections" })
      .getByRole("link", { name: "Skills" })
      .click();

    const heading = page.getByRole("heading", { name: "Technical Skills" });
    await expect(heading).toBeInViewport();

    const box = await heading.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.y).toBeGreaterThan(64);
  });

  test("reveals sections on scroll without runtime errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.setViewportSize({ width: 1280, height: 500 });
    await page.goto("/");
    await page.locator("#about div[style]").first().waitFor({ state: "attached" });

    const aboutReveal = page
      .locator("#about")
      .getByText(/I'm Probir Ghosh/)
      .first()
      .locator("xpath=ancestor::div[@style][1]");

    await page.locator("#about").scrollIntoViewIfNeeded();
    await expect(aboutReveal).toHaveCSS("opacity", "1", { timeout: 5000 });

    await page.locator("#contact").scrollIntoViewIfNeeded();
    await expect(page.locator("#contact").getByRole("link", { name: /LinkedIn/ })).toBeVisible();
    await page.waitForTimeout(900);

    expect(errors).toEqual([]);
  });

  test("unknown routes show the custom 404 page", async ({ page }) => {
    const response = await page.goto("/does-not-exist");

    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "This page doesn't exist." })).toBeVisible();
    await expect(page.getByRole("link", { name: "Back to the homepage" })).toBeVisible();
  });

  test("passes automated accessibility checks in both themes", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/dark/);

    const darkResults = await new AxeBuilder({ page }).analyze();
    expect(darkResults.violations).toEqual([]);

    await page.getByRole("button", { name: "Switch to light theme" }).click();
    await expect(page.locator("html")).not.toHaveClass(/dark/);

    const lightResults = await new AxeBuilder({ page }).analyze();
    expect(lightResults.violations).toEqual([]);
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("keeps all section content visible", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("#about")).toBeVisible();
    await expect(page.locator("#skills")).toBeVisible();
    await expect(page.locator("#experience")).toBeVisible();
    await expect(page.locator("#learning")).toBeVisible();
    await page.locator("#projects").scrollIntoViewIfNeeded();
    await expect(page.getByText("Projects coming soon.")).toBeVisible();
    await expect(page.locator("#contact")).toBeVisible();
  });
});
