import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";

const envPath = path.resolve(__dirname, "env/.env");
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
}


export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [
    ["html", { outputFolder: "playwright-report", open: "never" }],
    ["json", { outputFile: "playwright-report/test-results.json" }],
    ["list"],
  ],
  use: {
    baseURL: process.env.BASE_URL || "https://demoblaze.com",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    actionTimeout: 30000,
    headless: !!process.env.CI,
    viewport: { width: 1920, height: 1080 },
  },
  projects: [
    // Setup project - runs once to authenticate globally
    {
      name: "setup",
      testMatch: "**/setup/*.setup.ts",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1920, height: 1080 },
      },
    },

    // Chromium browser tests
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1920, height: 1080 },
        storageState: "fixtures/auth/userAuthState.json",
      },
      dependencies: ["setup"],
      testIgnore: ["**/setup/*.setup.ts"],
    },
    // Firefox browser tests
    {
      name: "firefox",
      use: {
        ...devices["Desktop Firefox"],
        viewport: { width: 1920, height: 1080 },
        storageState: "fixtures/auth/userAuthState.json",
      },
      dependencies: ["setup"],
      testIgnore: ["**/setup/*.setup.ts"],
    },
    // Safari (WebKit) browser tests
    {
      name: "webkit",
      use: {
        ...devices["Desktop Safari"],
        viewport: { width: 1920, height: 1080 },
        storageState: "fixtures/auth/userAuthState.json",
      },
      dependencies: ["setup"],
      testIgnore: ["**/setup/*.setup.ts"],
    },
  ],
});
