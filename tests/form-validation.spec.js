import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/');
  await page.getByRole('link', { name: 'Form Validation' }).click();
  await page.getByRole('textbox', { name: 'Username (lowercase letters' }).click();
  await page.getByRole('textbox', { name: 'Username (lowercase letters' }).pressSequentially('kohiugjh3', { delay: 80 });
  // await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).pressSequentially('qw233@gmail.com', { delay: 80 });
  // await page.getByRole('textbox', { name: 'Email' }).press('Tab');
  await page.getByRole('spinbutton', { name: 'Age (18 to 120)' }).pressSequentially('29', { delay: 80 });
  // await page.getByRole('textbox', { name: 'Password (at least 8' }).click();
  await page.getByRole('textbox', { name: 'Password (at least 8' }).pressSequentially('wrsfdfhjbnm', { delay: 80 });
  await page.getByRole('checkbox', { name: 'I accept the terms' }).check();
  await page.getByRole('button', { name: 'Create account' }).click();
});