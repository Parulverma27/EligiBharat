import { expect, test } from "@playwright/test";

test.describe("EligiBharat E2E Smoke Suite", () => {
  test("Home loads, fills profile, supports Family Mode, Save shortlist, and Hindi persistence", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: /See which government schemes may be for you/i,
      })
    ).toBeVisible();

    // Fill core profile fields directly on the card
    await page.getByLabel(/Age \(years\)/i).fill("32");
    await page.getByLabel(/State or UT/i).selectOption("Gujarat");
    await page.getByLabel(/Annual income/i).fill("120000");

    // Matches appear immediately
    await expect(page.getByRole("button", { name: /My matches \(/i })).toBeVisible();

    // Add a Child in Family Mode and confirm Chat becomes family-aware
    await page.getByRole("button", { name: /^Child$/i }).click();
    await expect(page.getByText(/Chatting for:/i)).toBeVisible();

    // Save first visible scheme card and check Saved (1) tab
    const firstSave = page.getByRole("button", { name: /^Save$/i }).first();
    await firstSave.click();
    await expect(page.getByRole("button", { name: /Saved \(1\)/i })).toBeVisible();

    // Switch to Hindi and verify it survives page reload
    await page.getByRole("button", { name: "हिन्दी" }).click();
    await expect(page.getByText(/आपकी प्रोफ़ाइल/i)).toBeVisible();
    await page.reload();
    await expect(page.getByText(/आपकी प्रोफ़ाइल/i)).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("Verified /schemes/[slug] and /schemes 2,066 directory search work", async ({
    page,
  }) => {
    await page.goto("/schemes/pm-kisan");
    await expect(
      page.getByRole("heading", { name: /Pradhan Mantri Kisan Samman Nidhi/i })
    ).toBeVisible();

    await page.goto("/schemes");
    await page
      .getByRole("button", { name: /Search All 2,066 Schemes/i })
      .click();
    await expect(
      page.getByText(/Showing 2,066 schemes from the full MyScheme directory/i)
    ).toBeVisible();
  });
});
