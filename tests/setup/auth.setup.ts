import { test as setup } from "../../fixtures/base.fixtures";

const authFile = "fixtures/auth/userAuthState.json";
const BASE_URL = process.env.BASE_URL || "https://demoblaze.com";
const STATIC_USERNAME = process.env.TEST_USERNAME || "testuser";
const STATIC_PASSWORD = process.env.TEST_PASSWORD || "testpassword";

setup("Login and save auth state", async ({ page, signupPage, loginPage }) => {
  setup.setTimeout(60000);

  const username = STATIC_USERNAME;
  const password = STATIC_PASSWORD;

  // 1. Navigate to base URL
  await page.goto(BASE_URL);
  await page.waitForLoadState("load");

  let dialogMessage = "";
  const handleDialog = async (dialog: { message: () => string; accept: () => Promise<void> }) => {
    dialogMessage = dialog.message();
    await dialog.accept();
  };
  page.on("dialog", handleDialog);

  // 2. Log in with the configured user
  await loginPage.openLoginModal();
  await page.waitForTimeout(1000); // Wait for Bootstrap fade-in
  await loginPage.login(username, password);

  // 3. Verify login was successful
  const isLoggedIn = await loginPage.isLoggedIn(15000);
  page.off("dialog", handleDialog);

  if (dialogMessage) {
    throw new Error(`Auth setup failed: ${dialogMessage}`);
  }

  if (!isLoggedIn) {
    throw new Error(
      `Auth setup failed: Could not log in with configured user "${username}".`
    );
  }

  // 4. Save the storage state
  await page.context().storageState({ path: authFile });
});
