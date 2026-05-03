import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./base.page";

export class ProductPage extends BasePage {
  readonly productImage: Locator;
  readonly productTitle: Locator;
  readonly productPrice: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    super(page);
    this.productImage = page.locator(".product-image img");
    this.productTitle = page.locator("h2.name");
    this.productPrice = page.locator("h3.price-container");
    this.addToCartButton = page.locator("a", { hasText: "Add to cart" });
  }

  async selectProduct(productName: string): Promise<void> {
    await this.page.locator(".card-title a", { hasText: productName }).click();
    await this.waitForLoadState();
  }

  async verifyProductLoaded(productName: string): Promise<boolean> {
    try {
      await expect(this.page.locator(".name")).toContainText(productName, { timeout: 10000 });
      return true;
    } catch {
      return false;
    }
  }
}
