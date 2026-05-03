import { test, expect } from "../fixtures/base.fixtures";

const BASE_URL = process.env.BASE_URL || "https://demoblaze.com";
const STATIC_USERNAME = process.env.TEST_USERNAME || "testuser";
const STATIC_PASSWORD = process.env.TEST_PASSWORD || "testpassword";

test.describe("Authentication & User Management", () => {
  // We want to test the login/signup UI, so we must start completely unauthenticated
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState("load");
  });

  test("Dynamic Sign Up", { tag: ["@ui", "@auth", "@signup"] }, async ({ signupPage }) => {
    await signupPage.openSignupModal();
    const dialogMessage = await signupPage.signup(STATIC_USERNAME, STATIC_PASSWORD);

    // Accept either: fresh signup or existing user
    expect(dialogMessage).toMatch(/Sign up successful\.|This user already exist\./);
  });

  test("Duplicate Sign Up", { tag: ["@ui", "@auth", "@signup"] }, async ({ signupPage }) => {
    await signupPage.openSignupModal();
    const dialogMessage = await signupPage.signup(STATIC_USERNAME, STATIC_PASSWORD);

    // Assert the duplicate user dialog is caught
    expect(dialogMessage).toContain("This user already exist.");
  });

  test("Valid Login", { tag: ["@ui", "@auth", "@login"] }, async ({ loginPage }) => {
    await loginPage.openLoginModal();
    await loginPage.login(STATIC_USERNAME, STATIC_PASSWORD);

    // Assert that nameofuser contains Welcome
    const isLoggedIn = await loginPage.isLoggedIn(10000);
    expect(isLoggedIn).toBe(true);
    await expect(loginPage.navbarUsername).toContainText("Welcome");
  });

  test("Invalid Login", { tag: ["@ui", "@auth", "@login"] }, async ({ page, loginPage }) => {
    let dialogMessage = "";
    page.once("dialog", (dialog) => {
      dialogMessage = dialog.message();
      dialog.accept();
    });

    await loginPage.openLoginModal();
    await loginPage.login(STATIC_USERNAME, "incorrect_password_123");
    
    // Wait for the modal fade out / API response before asserting
    await page.waitForTimeout(2000);

    // Assert the correct error dialog fires
    expect(dialogMessage).toContain("Wrong password.");
  });
});
