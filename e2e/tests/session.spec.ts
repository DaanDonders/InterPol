import { test, expect } from "@playwright/test";

test("session cookie is created on first visit and persists across reload", async ({ page, context }) => {
    await context.clearCookies();

    await page.goto("/");
    await expect(
        page.getByRole("heading", { name: /pollen voorkeuren/i }),
    ).toBeVisible();

    const cookiesAfterFirstVisit = await context.cookies();
    const sessionCookie = cookiesAfterFirstVisit.find(
        (c) => c.name === "interpol.sid",
    );
    expect(sessionCookie).toBeDefined();
    expect(sessionCookie!.value.length).toBeGreaterThan(0);
    expect(sessionCookie!.httpOnly).toBe(true);

    await page.reload();
    await expect(
        page.getByRole("heading", { name: /pollen voorkeuren/i }),
    ).toBeVisible();

    const cookiesAfterReload = await context.cookies();
    const sessionCookieAfterReload = cookiesAfterReload.find(
        (c) => c.name === "interpol.sid",
    );
    expect(sessionCookieAfterReload?.value).toBe(sessionCookie!.value);
});
