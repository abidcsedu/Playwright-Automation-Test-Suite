import { test, expect } from "../../fixtures/base.fixtures";

const BASE_URL = process.env.BASE_URL || "https://demoblaze.com";

test.describe("Cart Operations", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState("load");
  });

  test("Add Multiple Items", { tag: ["@ui", "@cart"] }, async ({ page, homePage, productPage, cartPage }) => {
    // Wait for items to load
    await homePage.page.waitForTimeout(1500);

    // Add first item
    await productPage.selectProduct("Samsung galaxy s6");
    const phoneAddMessage = await cartPage.addToCart();
    expect(phoneAddMessage).toContain("Product added.");

    // Go back home
    await page.goto(BASE_URL);
    await homePage.page.waitForTimeout(1500);

    // Add second item
    await productPage.selectProduct("Nokia lumia 1520");
    const secondAddMessage = await cartPage.addToCart();
    expect(secondAddMessage).toContain("Product added.");

    // Navigate to cart
    await cartPage.goToCart();

    // Assert both render as distinct rows
    const items = await cartPage.getCartItems();
    expect(items.length).toBeGreaterThanOrEqual(2);
  });

  test("Cart Total Calculation", { tag: ["@ui", "@cart"] }, async ({ page, homePage, productPage, cartPage }) => {
    // Wait for items to load
    await homePage.page.waitForTimeout(1500);

    // Add an item to ensure the cart isn't empty
    await productPage.selectProduct("Samsung galaxy s6");
    const addMessage = await cartPage.addToCart();
    expect(addMessage).toContain("Product added.");
    
    // Navigate to cart
    await cartPage.goToCart();

    // Extract item prices and convert to Numbers
    const itemPrices = await cartPage.getItemPrices();
    expect(itemPrices.length).toBeGreaterThan(0);

    // Calculate sum mathematically
    const calculatedTotal = itemPrices.reduce((sum, price) => sum + price, 0);

    // Assert they mathematically equal the "Total" displayed at the bottom
    const displayedTotal = await cartPage.getTotalPrice();
    expect(calculatedTotal).toEqual(displayedTotal);
  });

  test("Delete Item", { tag: ["@ui", "@cart"] }, async ({ page, homePage, productPage, cartPage }) => {
    // Wait for items to load
    await homePage.page.waitForTimeout(1500);

    // Add a product
    await productPage.selectProduct("Samsung galaxy s6");
    const addMessage = await cartPage.addToCart();
    expect(addMessage).toContain("Product added.");

    // Navigate to cart
    await cartPage.goToCart();

    const itemsBeforeDelete = await cartPage.getCartItems();
    expect(itemsBeforeDelete.length).toBeGreaterThan(0);

    // Delete first item
    await cartPage.deleteFirstItem();

    // Assert the item is removed from the DOM
    // Note: If there was only 1 item, count becomes 0. If multiple, count decreases.
    const itemsAfterDelete = await cartPage.getCartItems();
    expect(itemsAfterDelete.length).toBeLessThan(itemsBeforeDelete.length);

    // Also assert using toHaveCount if we started with exactly 1 item
    if (itemsBeforeDelete.length === 1) {
      await expect(cartPage.cartRows).toHaveCount(0);
    }
  });
});
