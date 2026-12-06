const {test, expect} = require('@playwright/test');

test('Select Values from Dropdown', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dropdown')
    await page.locator('#dropdown').selectOption('1');
    await page.waitForTimeout(2000);
    await page.locator ('#dropdown').selectOption('2');
    await page.waitForTimeout(2000);
    // await page.close();
});

// label
// value
// index
