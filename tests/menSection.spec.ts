import { test } from '@playwright/test';

test('Collect all Men products ending with "m"', async ({ page }) => {

const itemsEndingWithM: { name: string; price: string }[] = [];

await page.goto('https://automationteststore.com/');

await page.locator('xpath=//*[@id="categorymenu"]/nav/ul/li[6]/a').click();


const subcategoryLocator = page.locator('xpath=//*[@id="maincontainer"]/div/div/div/div/ul/li/a');
const subcategoryCount = await subcategoryLocator.count();

const subcategoryLinks: { href: string; name: string }[] = [];
for (let i = 0; i < subcategoryCount; i++) {
const sub = subcategoryLocator.nth(i);
const href = await sub.getAttribute('href');
const name = (await sub.textContent())?.trim() || '';
if (href) subcategoryLinks.push({ href, name });

}
for (const sub of subcategoryLinks) {

console.log('Opening subcategory:', sub.name);
await page.goto(sub.href);

await page.waitForSelector('xpath=//div[contains(@class,"thumbnails")]/div[contains(@class,"col-md-3")]');

const productCount = await page.locator('xpath=//div[contains(@class,"thumbnails")]/div[contains(@class,"col-md-3")]').count();

for (let j = 1; j <= productCount; j++) {

const productXpath = `(//div[contains(@class,"thumbnails")]/div[contains(@class,"col-md-3")])[${j}]`;

const name = (await page.locator(`xpath=${productXpath}//a[contains(@class,"prdocutname")]`).textContent())?.trim() || '';
const price = (await page.locator(`xpath=${productXpath}//div[contains(@class,"oneprice") or contains(@class,"pricenew")]`).textContent())?.trim() || '';

if (name.endsWith('m')) {

itemsEndingWithM.push({ name, price });

}
   }
     }

// 10. Log all matching products

console.log('Products ending with "m":', itemsEndingWithM);

});