import { test, expect } from '@playwright/test';

test.describe('Registration negative tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /sign up/i }).click();
    await expect(page.locator('.modal')).toBeVisible();
  });

  test('Should not allow registration if user already exists', async ({ page }) => {

    await page.fill('#signupName', 'Test');
    await page.fill('#signupLastName', 'TEST');
    await page.fill('#signupEmail', 'test11@test.com');
    await page.fill('#signupPassword', 'Password1');
    await page.fill('#signupRepeatPassword', 'Password1');

    await page.getByRole('button', { name: /register/i }).click();

    await expect(page.getByText('User already exists')).toBeVisible();
  });

  test('Should not allow submit empty registration form', async ({ page }) => {
    const registerButton = page.getByRole('button', { name: /register/i });
    await expect(registerButton).toBeDisabled();
  });

  test('Register button should be disabled if at least one field is invalid', async ({ page }) => {

    await page.fill('#signupName', 'John');
    await page.fill('#signupLastName', 'Doe');
    await page.fill('#signupEmail', 'wrong-email');
    await page.fill('#signupPassword', 'Password1');
    await page.fill('#signupRepeatPassword', 'Password1');

    await expect(page.getByRole('button', { name: /register/i })).toBeDisabled();
  });

  test('Should not accept invalid password', async ({ page }) => {

    await page.fill('#signupPassword', 'password');
    await page.fill('#signupRepeatPassword', 'password');

    await expect(page.getByText(/Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /register/i })).toBeDisabled();
  });

  test('Should not allow registration if passwords do not match', async ({ page }) => {

    await page.fill('#signupPassword', 'Password1');
    await page.fill('#signupRepeatPassword', 'Password2');
    await page.locator('.modal-title').click();

    await expect(page.getByText(/do not match/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /register/i })).toBeDisabled();
  });

});