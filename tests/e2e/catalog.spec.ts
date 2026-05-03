import { test, expect } from "../../fixtures/base.fixtures";

const BASE_URL = process.env.BASE_URL || "https://demoblaze.com";

test.describe("Catalog & Browsing", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState("load");
  });

  test("Category Filtering", { tag: ["@ui", "@catalog", "@filter"] }, async ({ homePage }) => {
    // Wait for the initial items to load
    await homePage.page.waitForTimeout(1500);

    // Phones
    await homePage.filterByPhones();
    let count = await homePage.getVisibleItemsCount();
    expect(count).toBeGreaterThan(0);

    // Laptops
    await homePage.filterByLaptops();
    count = await homePage.getVisibleItemsCount();
    expect(count).toBeGreaterThan(0);

    // Monitors
    await homePage.filterByMonitors();
    count = await homePage.getVisibleItemsCount();
    expect(count).toBeGreaterThan(0);
  });

  test("Product Details UI", { tag: ["@ui", "@catalog", "@pdp"] }, async ({ homePage, productPage }) => {
    // Wait for items to load
    await homePage.page.waitForTimeout(1500);

    // Click on a specific product from the homepage (e.g. Samsung galaxy s6)
    await productPage.selectProduct("Samsung galaxy s6");

    // Assert visibility of product details
    await expect(productPage.productImage).toBeVisible();
    await expect(productPage.productTitle).toBeVisible();
    await expect(productPage.productPrice).toBeVisible();
    await expect(productPage.addToCartButton).toBeVisible();
  });
});
