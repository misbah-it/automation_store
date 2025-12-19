import { test, expect } from '@playwright/test';

test('login and add items to cart', async ({ page }) => {

  await page.goto('https://automationteststore.com/');

  const loginPageLink = page.locator('#customer_menu_top');
  await loginPageLink.click();

  const loginName = page.locator('#loginFrm_loginname');
  const password = page.locator('#loginFrm_password');
  const loginBtn = page.getByRole('button', { name: 'Login' });

  await loginName.click();
  await loginName.fill('misbah');

  await password.click();
  await password.fill('12345');

  await loginBtn.click();

  const apparelLink = page.getByRole('link', { name: 'Apparel & accessories' });
  await apparelLink.click();

  const sortDropdown = page.locator('#sort');
  await sortDropdown.selectOption('p.price-ASC');

  const product120 = page.locator('a[data-id="120"]').first();
  const addToCartBtn = page.locator('.cart');

  await product120.click();
  await addToCartBtn.click();

  await page.goto('https://automationteststore.com/index.php?rt=product/category&path=68&sort=p.price-ASC&limit=20');

  const product119 = page.locator('[data-id="119"]').first();
  await product119.click();
  await addToCartBtn.click();

  // Add third shirt
  await page.goto('https://automationteststore.com/index.php?rt=product/category&path=68&sort=p.price-ASC&limit=20');
  const product121 = page.locator('[data-id="121"]').first();
  await product121.click();
  await addToCartBtn.click();

  await page.goto('https://automationteststore.com/index.php?rt=product/category&path=68&sort=p.price-ASC&limit=20');

  const firstProduct = page.locator('.col-md-2 > a').first();
  await firstProduct.click();

  await sortDropdown.selectOption('p.price-DESC');

  const product115 = page.locator('[data-id="115"]').first();
  await product115.click();

  const productQuantity = page.locator('#product_quantity');
  await productQuantity.click();
  await productQuantity.fill('2');

  await addToCartBtn.click();

  await page.goto('https://automationteststore.com/index.php?rt=checkout/cart');
});
