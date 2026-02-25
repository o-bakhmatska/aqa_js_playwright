export class HeroPage {
    constructor(page) {
      this.page = page;
      this.signUpButton = page.getByRole('button', { name: /sign up/i });
    }
  
    async open() {
      await this.page.goto('/');
    }
  
    async clickSignUp() {
      await this.signUpButton.click();
    }
  }