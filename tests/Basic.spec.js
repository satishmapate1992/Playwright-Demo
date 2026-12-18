const { test,expect } = require('@playwright/test');

test('browser fixture', async ({ browser }) => {

    const context = browser.newContext();
    const page = await context.newPage();
    page.goto('https://www.google.com/');


});

test.only('Page fixture', async ({ page }) => {

    await page.goto('https://www.google.com/');
    console.log(await page.title());
    await expect(page).toHaveTitle('Google');



});