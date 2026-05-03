import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { SignupPage } from "../pages/signup.page";
import { ProductPage } from "../pages/product.page";
import { CartPage } from "../pages/cart.page";
import { OrderPage } from "../pages/order.page";
import { HomePage } from "../pages/home.page";

type PageFixtures = {
  loginPage: LoginPage;
  signupPage: SignupPage;
  productPage: ProductPage;
  cartPage: CartPage;
  orderPage: OrderPage;
  homePage: HomePage;
};

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  signupPage: async ({ page }, use) => {
    await use(new SignupPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  orderPage: async ({ page }, use) => {
    await use(new OrderPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
});

export { expect } from "@playwright/test";
