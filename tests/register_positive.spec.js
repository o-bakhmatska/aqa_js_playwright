import { test, expect } from '@playwright/test';

test.describe('Registration positive tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /sign up/i }).click();
    await expect(page.locator('.modal')).toBeVisible();
  });

  test('Should successfully register a new user', async ({ page }) => {
    const uniqueEmail = `user_${Date.now()}@test.com`;

    await page.fill('#signupName', 'Anna');
    await page.fill('#signupLastName', 'Lee');
    await page.fill('#signupEmail', uniqueEmail);
    await page.fill('#signupPassword', 'Password1');
    await page.fill('#signupRepeatPassword', 'Password1');

    const registerButton = page.getByRole('button', { name: /register/i });

    await expect(registerButton).toBeEnabled();
    await registerButton.click();

    await expect(page.locator('.modal')).toHaveCount(0);
    await expect(page).toHaveURL(/.*garage/);
  });

});