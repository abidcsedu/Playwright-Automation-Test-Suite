import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./base.page";

export interface OrderDetails {
  name: string;
  country: string;
  city: string;
  card: string;
  month: string;
  year: string;
}

export class OrderPage extends BasePage {
  readonly placeOrderButton: Locator;
  readonly orderModal: Locator;
  readonly nameInput: Locator;
  readonly countryInput: Locator;
  readonly cityInput: Locator;
  readonly cardInput: Locator;
  readonly monthInput: Locator;
  readonly yearInput: Locator;
  readonly purchaseButton: Locator;
  readonly confirmationHeader: Locator;
  readonly confirmationButton: Locator;
  readonly confirmationText: Locator;

  constructor(page: Page) {
    super(page);

    this.placeOrderButton = page.locator("button", { hasText: "Place Order" });
    this.orderModal = page.locator("#orderModal");
    this.nameInput = page.locator("#name");
    this.countryInput = page.locator("#country");
    this.cityInput = page.locator("#city");
    this.cardInput = page.locator("#card");
    this.monthInput = page.locator("#month");
    this.yearInput = page.locator("#year");
    this.purchaseButton = page.locator("button", { hasText: "Purchase" });
    this.confirmationHeader = page.locator("h2", { hasText: "Thank you for your purchase!" });
    this.confirmationButton = page.locator("button", { hasText: "OK" });
    this.confirmationText = page.locator(".lead.text-muted");
  }

  async openOrderModal(): Promise<void> {
    await this.placeOrderButton.waitFor({ state: "visible" });
    await this.placeOrderButton.click();
    await expect(this.orderModal).toBeVisible({ timeout: 5000 });
  }

  async fillOrderForm(order: OrderDetails): Promise<void> {
    await this.nameInput.fill(order.name);
    await this.countryInput.fill(order.country);
    await this.cityInput.fill(order.city);
    await this.cardInput.fill(order.card);
    await this.monthInput.fill(order.month);
    await this.yearInput.fill(order.year);
  }

  async submitOrder(): Promise<void> {
    await this.purchaseButton.click();
  }

  async placeOrder(order: OrderDetails): Promise<void> {
    await this.openOrderModal();
    await this.fillOrderForm(order);
    await this.submitOrder();
  }

  async verifyOrderConfirmation(): Promise<void> {
    await expect(this.confirmationHeader).toBeVisible({ timeout: 10000 });
  }

  async closeConfirmation(): Promise<void> {
    await this.confirmationButton.click();
  }

  async getOrderConfirmationText(): Promise<string> {
    return (await this.confirmationText.textContent()) || "";
  }
}
