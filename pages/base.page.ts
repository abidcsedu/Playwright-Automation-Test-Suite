import { Page, Locator } from "@playwright/test";

export abstract class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(url: string): Promise<void> {
    await this.page.goto(url);
    await this.waitForLoadState();
  }

  async reloadPage(): Promise<void> {
    await this.page.reload();
    await this.waitForLoadState();
  }

  async waitForLoadState(
    state: "load" | "domcontentloaded" | "networkidle" = "load"
  ): Promise<void> {
    await this.page.waitForLoadState(state);
  }

  captureDialog(): Promise<string> {
    return new Promise((resolve) => {
      this.page.once("dialog", async (dialog) => {
        const message = dialog.message();
        await dialog.accept();
        resolve(message);
      });
    });
  }
}
