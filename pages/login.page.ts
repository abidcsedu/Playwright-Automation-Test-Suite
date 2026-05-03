import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  readonly loginLink: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly logoutLink: Locator;
  readonly loginModal: Locator;
  readonly navbarUsername: Locator;

  constructor(page: Page) {
    super(page);

    this.loginLink = page.locator("#login2");
    this.usernameInput = page.locator("#loginusername");
    this.passwordInput = page.locator("#loginpassword");
    this.loginButton = page.locator("button", { hasText: "Log in" });
    this.logoutLink = page.locator("#logout2");
    this.loginModal = page.locator("#logInModal");
    this.navbarUsername = page.locator("#nameofuser");
  }

  async openLoginModal(): Promise<void> {
    await this.loginLink.click();
    await expect(this.loginModal).toBeVisible({ timeout: 5000 });
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async isLoggedIn(timeout = 5000): Promise<boolean> {
    try {
      await expect(this.navbarUsername).toBeVisible({ timeout });
      return true;
    } catch {
      return false;
    }
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }

  async isLoggedOut(timeout = 5000): Promise<boolean> {
    try {
      await expect(this.loginLink).toBeVisible({ timeout });
      return true;
    } catch {
      return false;
    }
  }
}
