import { test, expect } from '@playwright/test';
import { HeroPage } from '../pages/HeroPage';
import { RegistrationModal } from '../pages/RegistrationModal';

test.describe('Registration validation tests', () => {

  test.beforeEach(async ({ page }) => {
    const hero = new HeroPage(page);
    const registration = new RegistrationModal(page);

    await hero.open();
    await hero.clickSignUp();
    await registration.expectVisible();
  });

  test('Should display Registration title', async ({ page }) => {
    const registration = new RegistrationModal(page);

    await expect(registration.title).toHaveText('Registration');
  });

  test('Validate required fields', async ({ page }) => {
    const registration = new RegistrationModal(page);

    const fields = [
      registration.nameInput,
      registration.lastNameInput,
      registration.emailInput,
      registration.passwordInput,
      registration.repeatPasswordInput
    ];

    for (const field of fields) {
      await field.click();
      await registration.title.click();

      await expect(
        registration.getFieldError(field)
      ).toBeVisible();
    }

    await expect(registration.registerButton).toBeDisabled();
  });

  test('Validate name and last name minimal length', async ({ page }) => {
    const registration = new RegistrationModal(page);

    await registration.nameInput.fill('A');
    await registration.lastNameInput.fill('B');
    await registration.title.click();

    await expect(
      registration.getFieldError(registration.nameInput)
    ).toBeVisible();

    await expect(
      registration.getFieldError(registration.lastNameInput)
    ).toBeVisible();

    await expect(registration.registerButton).toBeDisabled();
  });

  test('Validate invalid emails', async ({ page }) => {
    const registration = new RegistrationModal(page);

    const invalidEmails = [
      'test@@mail.com',
      'test@mail..com',
      'test@ma!l.com',
      'wrong-email',
      'test@mail',
      'test.mail.com'
    ];

    for (const email of invalidEmails) {
      await registration.emailInput.fill(email);
      await registration.title.click();

      await expect(
        registration.getFieldError(registration.emailInput)
      ).toContainText('Email');

      await expect(registration.registerButton).toBeDisabled();
    }
  });

  test('Validate invalid passwords', async ({ page }) => {
    const registration = new RegistrationModal(page);

    const invalidPasswords = [
      'short1A',        // < 8
      'alllowercase1',  // no capital
      'ALLUPPERCASE1',  // no small
      'NoNumberPass',   // no digit
      'password',       // weak
      'PASSWORD1',      // no small
      'Pass1'           // too short
    ];

    for (const password of invalidPasswords) {
      await registration.passwordInput.fill(password);
      await registration.repeatPasswordInput.fill(password);
      await registration.title.click();

      await expect(
        registration.passwordError()
      ).toContainText('8 to 15 characters');

      await expect(registration.registerButton).toBeDisabled();
    }
  });

  test('Validate passwords do not match', async ({ page }) => {
    const registration = new RegistrationModal(page);

    await registration.passwordInput.fill('Password1');
    await registration.repeatPasswordInput.fill('Password2');
    await registration.title.click();

    await expect(
      registration.repeatPasswordError()
    ).toContainText('do not match');

    await expect(registration.registerButton).toBeDisabled();
  });

  test('Register button enabled only when all fields are valid', async ({ page }) => {
    const registration = new RegistrationModal(page);

    await registration.fillForm({
      name: 'Alisa',
      lastName: 'Lui',
      email: 'alisa.lui@test.com',
      password: 'Password1',
      repeatPassword: 'Password1'
    });

    await expect(registration.registerButton).toBeEnabled();
  });

});