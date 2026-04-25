import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        environment: "node",
        setupFiles: ["./vitest.setup.ts"],
        include: [
            "src/**/*.test.ts",
            "tests/**/*.test.ts",
        ],
        // Integration tests boot Postgres containers and need more time.
        testTimeout: 60_000,
        hookTimeout: 60_000,
        coverage: {
            provider: "v8",
            include: ["src/**/*.ts"],
            exclude: ["src/**/*.test.ts", "src/server.ts"],
            reporter: ["text", "html", "lcov"],
        },
    },
});
