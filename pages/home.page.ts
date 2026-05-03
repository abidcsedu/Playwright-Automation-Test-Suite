import { Page, Locator } from "@playwright/test";
import { BasePage } from "./base.page";

export class HomePage extends BasePage {
  readonly categoryPhones: Locator;
  readonly categoryLaptops: Locator;
  readonly categoryMonitors: Locator;
  readonly itemContainer: Locator;

  constructor(page: Page) {
    super(page);
    this.categoryPhones = page.locator("#itemc", { hasText: "Phones" });
    this.categoryLaptops = page.locator("#itemc", { hasText: "Laptops" });
    this.categoryMonitors = page.locator("#itemc", { hasText: "Monitors" });
    this.itemContainer = page.locator("#tbodyid");
  }

  async filterByPhones(): Promise<void> {
    await this.categoryPhones.click();
    await this.page.waitForTimeout(1000); // Wait for API response and DOM update
  }

  async filterByLaptops(): Promise<void> {
    await this.categoryLaptops.click();
    await this.page.waitForTimeout(1000);
  }

  async filterByMonitors(): Promise<void> {
    await this.categoryMonitors.click();
    await this.page.waitForTimeout(1000);
  }

  async getVisibleItemsCount(): Promise<number> {
    return await this.itemContainer.locator(".col-lg-4").count();
  }
}
