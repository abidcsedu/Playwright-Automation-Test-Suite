import { Page, Locator } from "@playwright/test";
import { BasePage } from "./base.page";

export class CartPage extends BasePage {
  readonly cartLink: Locator;
  readonly cartRows: Locator;
  readonly totalPrice: Locator;

  constructor(page: Page) {
    super(page);

    this.cartLink = page.locator("#cartur");
    this.cartRows = page.locator("#tbodyid tr.success");
    this.totalPrice = page.locator("#totalp");
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
    await this.page.waitForTimeout(1500);
  }

  async addToCart(): Promise<string> {
    const dialogMessagePromise = this.captureDialog();
    await this.page.locator("a", { hasText: "Add to cart" }).click();

    const message = await Promise.race([
      dialogMessagePromise,
      new Promise<string>((resolve) => setTimeout(() => resolve(""), 5000)),
    ]);

    await this.page.waitForTimeout(1500);
    return message;
  }

  async getCartItems(): Promise<Locator[]> {
    return await this.cartRows.all();
  }

  async getItemPrices(): Promise<number[]> {
    const rows = await this.cartRows.all();
    const prices: number[] = [];
    for (const row of rows) {
      // The price is typically in the 3rd column (index 2)
      const priceText = await row.locator("td").nth(2).textContent();
      if (priceText) {
        prices.push(Number(priceText.trim()));
      }
    }
    return prices;
  }

  async getTotalPrice(): Promise<number> {
    const text = await this.totalPrice.textContent();
    return Number(text?.trim() || "0");
  }

  async deleteFirstItem(): Promise<void> {
    await this.cartRows.nth(0).locator("a", { hasText: "Delete" }).click();
    await this.page.waitForTimeout(1500);
  }
}
