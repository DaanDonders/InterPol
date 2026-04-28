import { defineConfig, devices } from "@playwright/test";

const isCI = !!process.env.CI;

export default defineConfig({
    testDir: "./tests",
    fullyParallel: true,
    forbidOnly: isCI,
    retries: isCI ? 2 : 0,
    workers: isCI ? 1 : undefined,
    reporter: isCI
        ? [["junit", { outputFile: "e2e-results.xml" }], ["html", { open: "never" }], ["list"]]
        : [["list"], ["html"]],

    use: {
        baseURL: process.env.BASE_URL ?? "http://localhost:3000",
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
    // In CI we run the production builds for speed and stability; locally we
    // run the dev servers so iteration is fast.
    webServer: [
        {
            command: isCI ? "node dist/server.js" : "npm run dev",
            cwd: "../backend",
            url: "http://localhost:3001/api/health",
            reuseExistingServer: !isCI,
            timeout: 120_000,
            stdout: "pipe",
            stderr: "pipe",
        },
        {
            command: isCI ? "npm run start" : "npm run dev",
            cwd: "../frontend",
            url: "http://localhost:3000",
            reuseExistingServer: !isCI,
            timeout: 120_000,
            stdout: "pipe",
            stderr: "pipe",
        },
    ],
});
