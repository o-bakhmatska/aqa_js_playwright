import { expect } from '@playwright/test';

export class RegistrationModal {
  constructor(page) {
    this.page = page;

    this.modal = page.locator('.modal-content');
    this.title = page.locator('.modal-title');

    this.nameInput = page.locator('#signupName');
    this.lastNameInput = page.locator('#signupLastName');
    this.emailInput = page.locator('#signupEmail');
    this.passwordInput = page.locator('#signupPassword');
    this.repeatPasswordInput = page.locator('#signupRepeatPassword');

    this.registerButton = page.getByRole('button', { name: /register/i });
  }

  async fillForm({
    name,
    lastName,
    email,
    password,
    repeatPassword
  }) {
    if (name) await this.nameInput.fill(name);
    if (lastName) await this.lastNameInput.fill(lastName);
    if (email) await this.emailInput.fill(email);
    if (password) await this.passwordInput.fill(password);
    if (repeatPassword) await this.repeatPasswordInput.fill(repeatPassword);
  }

  async submit() {
    await this.registerButton.click();
  }

  async close() {
    await this.page.locator('.btn-close').click();
  }

  error(message) {
    return this.page.getByText(message);
  }

  async expectVisible() {
    await expect(this.modal).toBeVisible();
  }
  passwordError() {
    return this.passwordInput.locator('..').locator('p');
  }
  
  repeatPasswordError() {
    return this.repeatPasswordInput.locator('..').locator('p');
  }
  
  getFieldError(fieldLocator) {
    return fieldLocator.locator('..').locator('p');
  }
}