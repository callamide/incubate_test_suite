const { BasePage } = require('./BasePage');
const { ROUTES } = require('../utils/testData');

class RetainTiersPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1 });
    this.quickEnrolForm = page.locator('#quickEnrol');
    this.quickEnrolSubmitButton = this.quickEnrolForm.locator('button[type="submit"]');
    this.tiersSection = page.locator('#tiers');
    this.faqItems = page.locator('details');
  }

  async open() {
    return this.goto(ROUTES.RETAIN_TIERS);
  }

  /**
   * Get a quick-enrol tier radio input by label text/regex.
   * @param {string | RegExp} labelPattern
   */
  getTierRadio(labelPattern) {
    return this.page.getByRole('radio', { name: labelPattern });
  }

  /**
   * Select a tier in the quick enrol form by clicking its visible card label
   * (the underlying radio input uses Tailwind's sr-only class).
   * @param {string | RegExp} labelPattern
   */
  async selectQuickEnrolTier(labelPattern) {
    await this.quickEnrolForm.locator('label').filter({ hasText: labelPattern }).first().click();
  }

  /**
   * Return the current form action attribute of #quickEnrol.
   */
  async getQuickEnrolFormAction() {
    return this.quickEnrolForm.getAttribute('action');
  }

  /**
   * Get a tier comparison button by accessible name.
   * @param {string} buttonName
   */
  getChooseTierButton(buttonName) {
    return this.page.getByRole('button', { name: buttonName });
  }
}

module.exports = { RetainTiersPage };
