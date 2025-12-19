import { test, expect } from '@playwright/test';

test('Scenario 1 (XPath selectors) - Login, select Dove product, add to cart, verify', async ({ page }) => {
  await page.goto('https://automationteststore.com/');


  await page.locator('xpath=//a[text()="Login or register"]').click();


  await page.locator('//input[@id="loginFrm_loginname"]').fill('misbah');
  await page.locator('//input[@id="loginFrm_password"]').fill('12345');
  await page.locator('//button[@title="Login"]').click();

  await expect(page.locator('text=Welcome back')).toBeVisible();

  await page.locator('xpath=(//a[@href="https://automationteststore.com/"])[2]').click();

  
  await page.locator('xpath=//a[@href="https://automationteststore.com/index.php?rt=product/manufacturer&manufacturer_id=18"]').click();



const dropDown = page.locator('xpath=//*[@id="sort"]');
await dropDown.click();

const optionCount = await dropDown.locator('option').count();

await dropDown.selectOption({ index: optionCount - 1 });

  await page.locator('xpath=//i[contains(@class,"fa-cart-plus")]').first().click();


await page.locator('xpath=//a[@title="Added to cart"]').click();


  // 9️⃣ Assertions using your exact cart XPaths

  // Product name

//await expect(page.locator('xpath=//a[contains(text(),"Men+Care Active Clean Shower Tool")]'))
   // .toHaveText(/./);

 // Product quantity input


// Unit price (same row as the product, first right-aligned cell)


// Total price (same row as the product, second right-aligned cell)

});
