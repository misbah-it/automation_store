import { test, expect } from '@playwright/test';

test('goto skin care category and add sale items to cart', async ({ page }) => {

  await page.goto('https://automationteststore.com/');


  const skinCareCategory = page.locator('//*[@id="categorymenu"]/nav/ul/li[4]/a');
  await skinCareCategory.click();

  const productsList = page.locator("//div[contains(@class,'thumbnails')]//div[contains(@class,'col-md-3')]");
  await productsList.first().waitFor({ state: 'visible', timeout: 10000 });

  const itemsCount = await productsList.count();

  let saleCount = 0;
  let outOfStockCount = 0;

  for (let i = 0; i < itemsCount; i++) {
    const product = productsList.nth(i);

    const productNameLocator = product.locator("a.prdocutname");
    await productNameLocator.waitFor({ state: 'visible', timeout: 10000 });

    const isOutOfStock = await product.locator("span.nostock").count();
    if (isOutOfStock > 0) {
      outOfStockCount++;
    }
    const isOnSale = await product.locator("span.sale").count();
    if (isOnSale > 0) {
      saleCount++;

      await product.hover();

      const addToCartBtn = product.locator("a.productcart");
      await addToCartBtn.click({ force: true });

      await page.waitForTimeout(500);
    }
  }


  console.log(`Total sale items: ${saleCount}`);
  console.log(`Total out-of-stock items: ${outOfStockCount}`);
});
