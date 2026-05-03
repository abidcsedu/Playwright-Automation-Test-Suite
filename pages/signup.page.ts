import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./base.page";

export class SignupPage extends BasePage {
  readonly signupLink: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signupButton: Locator;
  readonly signupModal: Locator;

  constructor(page: Page) {
    super(page);

    this.signupLink = page.locator("#signin2");
    this.usernameInput = page.locator("#sign-username");
    this.passwordInput = page.locator("#sign-password");
    this.signupButton = page.locator("button", { hasText: "Sign up" });
    this.signupModal = page.locator("#signInModal");
  }

  async openSignupModal(): Promise<void> {
    await this.signupLink.click();
    await expect(this.signupModal).toBeVisible({ timeout: 5000 });
  }

  async signup(username: string, password: string): Promise<string> {
    const dialogMessagePromise = this.captureDialog();

    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signupButton.click();

    const message = await Promise.race([
      dialogMessagePromise,
      new Promise<string>((resolve) => setTimeout(() => resolve(""), 5000)),
    ]);

    return message;
  }
}
