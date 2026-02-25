import { test, expect } from '@playwright/test';

test.describe('Registration validation tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /sign up/i }).click();
    await expect(page.locator('.modal')).toBeVisible();
  });

  test('Should display Registration title', async ({ page }) => {
    await expect(page.locator('.modal-title'))
      .toHaveText('Registration');
  });

  test('Validate required fields', async ({ page }) => {

    const fields = [
      '#signupName',
      '#signupLastName',
      '#signupEmail',
      '#signupPassword',
      '#signupRepeatPassword'
    ];

    for (const selector of fields) {
      await page.click(selector);
      await page.locator('.modal-title').click();
      await expect(page.locator(`${selector} + .invalid-feedback`)).toBeVisible();
    }

    await expect(page.getByRole('button', { name: /register/i })).toBeDisabled();
  });

  test('Validate invalid emails', async ({ page }) => {

    const invalidEmails = [
      'test@@mail.com',
      'test@mail..com',
      'test@ma!l.com',
      'wrong-email'
    ];

    for (const email of invalidEmails) {
      await page.fill('#signupEmail', email);
      await page.locator('.modal-title').click();
      await expect(page.getByText(/Email is incorrect/i)).toBeVisible();
      await expect(page.getByRole('button', { name: /register/i })).toBeDisabled();
    }
  });

  test('Validate invalid passwords', async ({ page }) => {

    const invalidPasswords = [
      'short1A',
      'alllowercase1',
      'ALLUPPERCASE1',
      'NoNumberPass'
    ];

    for (const password of invalidPasswords) {
      await page.fill('#signupPassword', password);
      await page.locator('.modal-title').click();
      await expect(page.getByText(/Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter/i)).toBeVisible();
      await expect(page.getByRole('button', { name: /register/i })).toBeDisabled();
    }
  });

});