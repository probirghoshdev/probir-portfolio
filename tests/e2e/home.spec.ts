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
