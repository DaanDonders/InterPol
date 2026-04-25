import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
    testDir: "./tests",
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    reporter: process.env.CI
        ? [["junit", { outputFile: "results.xml" }], ["html"]]
        : [["list"], ["html"]],

    use: {
        baseURL: "http://localhost:3000",
        trace: "on-first-retry",
        screenshot: "only-on-failure",
    },

    projects: [
        { name: "chromium", use: { ...devices["Desktop Chrome"] } },
        // Uncomment to run cross-browser:
        // { name: "firefox", use: { ...devices["Desktop Firefox"] } },
        // { name: "webkit", use: { ...devices["Desktop Safari"] } },
    ],

    // Auto-start both servers before tests. Postgres must already be running
    // (e.g. `docker compose -f ../docker/docker-compose.yml up -d`).
    webServer: [
        {
            command: "npm run dev",
            cwd: "../backend",
            url: "http://localhost:3001/api/health",
            reuseExistingServer: !process.env.CI,
            timeout: 120_000,
        },
        {
            command: "npm run dev",
            cwd: "../frontend",
            url: "http://localhost:3000",
            reuseExistingServer: !process.env.CI,
            timeout: 120_000,
        },
    ],
});
