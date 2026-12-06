import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/');
  await page.getByRole('link', { name: 'Two-Factor Login' }).click();
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).pressSequentially('tomsmith', { delay: 60 });
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).pressSequentially('SuperSecretPassword!', { delay: 60 });
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('textbox', { name: 'One-time code' }).click();
  const otp = (await page.locator('#otp-code').innerText()).trim();
  await page.getByRole('textbox', { name: 'One-time code' }).pressSequentially(otp, { delay: 60 });
  await page.getByRole('button', { name: 'Verify' }).click();
  await page.getByRole('link', { name: 'Logout' }).click();
  await page.waitForTimeout(2000);
});