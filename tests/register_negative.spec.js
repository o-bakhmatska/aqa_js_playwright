// register.negative.spec.js

import { test, expect } from '@playwright/test';
import { HeroPage } from '../pages/HeroPage';
import { RegistrationModal } from '../pages/RegistrationModal';

test.describe('Registration negative tests', () => {

  test.beforeEach(async ({ page }) => {
    const hero = new HeroPage(page);
    const registration = new RegistrationModal(page);

    await hero.open();
    await hero.clickSignUp();
    await registration.expectVisible();
  });

  test('Should not allow existing user', async ({ page }) => {
    const registration = new RegistrationModal(page);

    await registration.fillForm({
      name: 'Test',
      lastName: 'TEST',
      email: 'test11@test.com',
      password: 'Password1',
      repeatPassword: 'Password1'
    });

    await registration.submit();

    await expect(registration.error('User already exists')).toBeVisible();
  });

  test('Register button disabled if form empty', async ({ page }) => {
    const registration = new RegistrationModal(page);
    await expect(registration.registerButton).toBeDisabled();
  });

  test('Should not allow registration if passwords do not match', async ({ page }) => {
    const registration = new RegistrationModal(page);

    await registration.passwordInput.fill('Password1');
    await registration.repeatPasswordInput.fill('Password2');
    await registration.title.click(); 

    await expect(
      registration.error('Passwords do not match')
    ).toBeVisible();

    await expect(registration.registerButton).toBeDisabled();
  });

  test('Should not accept invalid password', async ({ page }) => {
    const registration = new RegistrationModal(page);

    await registration.passwordInput.fill('password');
    await registration.repeatPasswordInput.fill('password');
    await registration.title.click();

    await expect(registration.passwordError()).toContainText('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');

    await expect(registration.registerButton).toBeDisabled();
  });

  test('Register button should be disabled if at least one field is invalid', async ({ page }) => {
    const registration = new RegistrationModal(page);

    await registration.fillForm({
      name: 'John',
      lastName: 'Doe',
      email: 'wrong-email',
      password: 'Password1',
      repeatPassword: 'Password1'
    });

    await expect(registration.registerButton).toBeDisabled();
  });

});