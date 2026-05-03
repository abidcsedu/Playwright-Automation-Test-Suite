import { test, expect } from "../../fixtures/base.fixtures";
import { faker } from "@faker-js/faker";

const BASE_URL = process.env.BASE_URL || "https://demoblaze.com";
const STATIC_USERNAME = process.env.TEST_USERNAME || "testuser";
const STATIC_PASSWORD = process.env.TEST_PASSWORD || "testpassword";

test.describe("Checkout & Payment", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState("load");
  });

  test("E2E Happy Path", { tag: ["@ui", "@checkout", "@e2e"] }, async ({ page, loginPage, homePage, productPage, cartPage, orderPage }) => {
    test.setTimeout(90000);

    // Wait for redirect/render
    await page.waitForTimeout(1500);

    const isLoggedIn = await loginPage.isLoggedIn(10000);
    expect(isLoggedIn).toBe(true);

    // 2. Add an item
    await productPage.selectProduct("Samsung galaxy s6");
    const addMessage = await cartPage.addToCart();
    expect(addMessage).toContain("Product added.");

    // 3. Proceed to the cart
    await cartPage.goToCart();

    // 4. Fill out the "Place Order" web form and click "Purchase"
    const orderDetails = {
      name: faker.person.fullName(),
      country: faker.location.country(),
      city: faker.location.city(),
      card: faker.finance.creditCardNumber(),
      month: String(faker.date.future().getMonth() + 1),
      year: String(faker.date.future().getFullYear()),
    };
    
    await orderPage.placeOrder(orderDetails);

    // 5. Assert the visibility of the SweetAlert success modal
    await orderPage.verifyOrderConfirmation();
    
    // 6. Assert the dynamically generated Order ID
    const confirmationText = await orderPage.getOrderConfirmationText();
    expect(confirmationText).toContain("Id:");
    
    // Cleanup
    await orderPage.closeConfirmation();
  });

  test("Empty Form Validation", { tag: ["@ui", "@checkout", "@negative"] }, async ({ page, homePage, productPage, cartPage, orderPage }) => {
    // Add an item so we can checkout
    await homePage.page.waitForTimeout(1500);
    await productPage.selectProduct("Samsung galaxy s6");
    const addMessage = await cartPage.addToCart();
    expect(addMessage).toContain("Product added.");
    await cartPage.goToCart();

    let dialogMessage = "";
    page.once("dialog", (dialog) => {
      dialogMessage = dialog.message();
      dialog.accept();
    });

    // Attempt to purchase without filling out the modal form
    await orderPage.openOrderModal();
    await orderPage.submitOrder();

    // Assert the system blocks the transaction by triggering a native browser alert
    // Wait for alert to fire
    await page.waitForTimeout(1000);
    expect(dialogMessage).toContain("Please fill out Name and Creditcard.");
  });

  test("Total Price Consistency", { tag: ["@ui", "@checkout"] }, async ({ page, homePage, productPage, cartPage, orderPage }) => {
    // Wait for items to load
    await homePage.page.waitForTimeout(1500);

    // Add an item
    await productPage.selectProduct("Samsung galaxy s6");
    const addMessage = await cartPage.addToCart();
    expect(addMessage).toContain("Product added.");

    // Navigate to cart
    await cartPage.goToCart();

    // Wait for cart rows and total to render
    await expect(cartPage.cartRows).toHaveCount(1);
    await expect
      .poll(async () => await cartPage.getTotalPrice())
      .toBeGreaterThan(0);

    // Get calculated cart total prior to checkout
    const cartTotal = await cartPage.getTotalPrice();

    // Checkout
    const orderDetails = {
      name: faker.person.fullName(),
      country: faker.location.country(),
      city: faker.location.city(),
      card: faker.finance.creditCardNumber(),
      month: String(faker.date.future().getMonth() + 1),
      year: String(faker.date.future().getFullYear()),
    };
    await orderPage.placeOrder(orderDetails);
    await orderPage.verifyOrderConfirmation();

    // Assert that the final charged amount shown strictly matches
    const confirmationText = await orderPage.getOrderConfirmationText();
    expect(confirmationText).toContain(`Amount: ${cartTotal} USD`);

    // Cleanup
    await orderPage.closeConfirmation();
  });
});
