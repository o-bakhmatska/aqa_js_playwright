import { test, expect } from '@playwright/test';
import { HeroPage } from '../pages/HeroPage';
import { RegistrationModal } from '../pages/RegistrationModal';

test.describe('Registration positive tests', () => {

  test('Should successfully register new user', async ({ page }) => {
    const hero = new HeroPage(page);
    const registration = new RegistrationModal(page);

    await hero.open();
    await hero.clickSignUp();
    await registration.expectVisible();

    const uniqueEmail = `user_${Date.now()}@test.com`;

    await registration.fillForm({
      name: 'Anna',
      lastName: 'Lee',
      email: uniqueEmail,
      password: 'Password1',
      repeatPassword: 'Password1'
    });

    await expect(registration.registerButton).toBeEnabled();
    await registration.submit();

    await expect(registration.modal).toHaveCount(0);
    await expect(page).toHaveURL(/garage/);
  });

});