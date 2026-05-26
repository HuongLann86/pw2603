import { test, expect } from '@playwright/test';

test('should successfully login with valid credentials', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
 
  await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
  await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
  await page.getByRole('button', { name: ' Login' }).click();

  await expect(page.locator('#flash')).toContainText('You logged into a secure area! ×');
  await page.getByRole('heading', { name: 'Welcome to the Secure Area.' }).click();
});