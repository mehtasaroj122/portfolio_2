import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = [
  "/",
  "/projects",
  "/projects/library-management-system",
  "/contact",
  "/thank-you",
  "/sitemap.xml",
  "/robots.txt",
  "/manifest.webmanifest",
  "/opengraph-image",
  "/missing-route-check",
];

const viewports = [
  { width: 320, height: 568 },
  { width: 375, height: 667 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 720 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

test.describe("routes and assets", () => {
  for (const route of routes) {
    test(`${route} responds`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status()).toBe(route === "/missing-route-check" ? 404 : 200);
    });
  }

  test("profile image, LMS image, and CV are available", async ({ request }) => {
    for (const path of [
      "/images/image.png",
      "/projects/library-management-system.png",
      "/documents/saroj_cv.pdf",
      "/opengraph-image",
    ]) {
      const response = await request.get(path);
      expect(response.status(), path).toBe(200);
    }
  });

  test("security headers are present", async ({ request }) => {
    const response = await request.get("/");
    expect(response.headers()["x-content-type-options"]).toBe("nosniff");
    expect(response.headers()["x-frame-options"]).toBe("DENY");
  });
});

test.describe("navigation and theme", () => {
  test("key routes do not emit console errors or page errors", async ({ page }) => {
    const messages: string[] = [];
    page.on("console", (message) => {
      if (["error", "warning"].includes(message.type())) {
        messages.push(`${message.type()}: ${message.text()}`);
      }
    });
    page.on("pageerror", (error) => messages.push(`pageerror: ${error.message}`));

    for (const route of ["/", "/projects", "/projects/library-management-system", "/contact"]) {
      await page.goto(route);
      await page.waitForLoadState("networkidle");
    }

    expect(messages).toEqual([]);
  });

  test("desktop navigation, anchors, project link, and back-to-top work", async ({ page }) => {
    await page.goto("/");
    await page.getByLabel("Primary navigation").getByRole("link", { name: "Work" }).click();
    await expect(page.locator("#work")).toBeInViewport();

    await page.getByRole("link", { name: "View case study" }).first().click();
    await expect(page).toHaveURL(/\/projects\/library-management-system$/);
    await expect(page.getByRole("heading", { name: "Library Management System", level: 1 })).toBeVisible();

    await page.getByRole("link", { name: "Back to projects" }).click();
    await expect(page).toHaveURL(/\/projects$/);

    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.getByRole("button", { name: "Back to top" }).click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(20);
  });

  test("mobile menu supports open, close, and escape", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const menuButton = page.getByRole("button", { name: "Open menu" });
    await menuButton.click();
    await expect(page.getByRole("dialog", { name: "Mobile navigation" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Mobile navigation" })).toBeHidden();
  });

  test("theme toggle persists after refresh", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    const toggle = page.getByRole("button", { name: /Theme:/ });

    await toggle.click();
    const firstTheme = await html.getAttribute("data-theme");
    await page.reload();

    if (firstTheme) {
      await expect(html).toHaveAttribute("data-theme", firstTheme);
    } else {
      await expect(html).not.toHaveAttribute("data-theme", /dark|light/);
    }
  });

  test("download CV link points to the real document", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: /Download CV|CV/ }).first()).toHaveAttribute(
      "href",
      "/documents/saroj_cv.pdf",
    );
  });
});

test.describe("responsive layout", () => {
  for (const viewport of viewports) {
    test(`no horizontal overflow at ${viewport.width}x${viewport.height}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto("/");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(1);
      await expect(page.getByRole("heading", { name: "Saroj Kumar Mehta" })).toBeVisible();
    });
  }
});

test.describe("contact form", () => {
  test("client validation blocks empty required fields", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send message" }).click();
    const invalidCount = await page.locator("input:invalid, textarea:invalid").count();
    expect(invalidCount).toBeGreaterThan(0);
  });

  test("invalid email and short message are rejected before false success", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel("Name").fill("Tester");
    await page.getByLabel("Email").fill("bad-email");
    await page.getByRole("textbox", { name: "Message" }).fill("Too short");
    await page.getByRole("button", { name: "Send message" }).click();
    const invalidCount = await page.locator("input:invalid, textarea:invalid").count();
    expect(invalidCount).toBeGreaterThan(0);
  });

  test("valid form shows setup message when delivery is not configured", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel("Name").fill("Tester");
    await page.getByLabel("Email").fill("tester@saroj.test");
    await page
      .getByRole("textbox", { name: "Message" })
      .fill("This is a valid test message for the portfolio contact form.");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText(/delivery is not configured|Set CONTACT_RECEIVER_EMAIL/)).toBeVisible();
    await expect(page.getByText(/Message submitted successfully/i)).toHaveCount(0);
  });

  test("honeypot submissions are rejected", async ({ request }) => {
    const response = await request.post("/api/contact", {
      form: {
        name: "Spam Test",
        email: "spam@saroj.test",
        type: "General message",
        message: "This message should be rejected because the honeypot is filled.",
        website: "https://spam.example",
      },
    });
    expect(response.status()).toBe(400);
  });
});

test.describe("accessibility smoke checks", () => {
  test("reduced-motion users still see primary content", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Saroj Kumar Mehta" })).toBeVisible();
    await expect(page.getByRole("link", { name: "View Work" })).toBeVisible();
  });

  for (const route of ["/", "/projects", "/projects/library-management-system", "/contact"]) {
    test(`${route} has no serious axe violations`, async ({ page }) => {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .disableRules(["color-contrast"])
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }
});
