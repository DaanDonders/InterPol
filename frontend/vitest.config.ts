import { defineConfig } from "vitest/config";
import { resolve } from "path";

export default defineConfig({
    test: {
        environment: "jsdom",
        globals: true,
        setupFiles: ["./vitest.setup.ts"],
        include: [
            "app/**/*.test.ts",
            "app/**/*.test.tsx",
            "src/**/*.test.ts",
            "src/**/*.test.tsx",
            "tests/**/*.test.ts",
            "tests/**/*.test.tsx",
        ],
        coverage: {
            provider: "v8",
            include: ["app/**/*.{ts,tsx}"],
            exclude: ["app/**/*.test.{ts,tsx}", "app/layout.tsx"],
            reporter: ["text", "html", "lcov"],
        },
    },
    resolve: {
        alias: {
            "@": resolve(__dirname, "."),
        },
    },
});
