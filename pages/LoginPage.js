const { BasePage } = require('./BasePage');
const { ROUTES } = require('../utils/testData');

/**
 * Page Object for /login.
 * Note: Intentionally restricted to non-destructive UI inspection and auth-guard verification
 * because the authentication endpoint includes bot-verification controls.
 */
class LoginPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1, name: /Log in to your account/i });
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.togglePasswordButton = page.getByRole('button', { name: /Show password|Hide password/i });
    this.rememberMeCheckbox = page.locator('#remember');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot your password?' });
    this.signupLink = page.getByRole('link', { name: 'Signup' });
    this.corporateSignupLink = page.getByRole('link', { name: 'Create a corporate account' });
  }

  async open() {
    return this.goto(ROUTES.LOGIN);
  }

  async togglePasswordVisibility() {
    await this.togglePasswordButton.click();
  }
}

module.exports = { LoginPage };
