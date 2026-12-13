const { BasePage } = require('./BasePage');
const { ROUTES } = require('../utils/testData');

class ForCompaniesPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1 });
    this.monthlyTab = page.getByRole('tab', { name: 'Monthly' });
    this.annualTab = page.getByRole('tab', { name: /Annual/i });
    this.chooseCoursesLink = page.getByRole('link', { name: 'Choose courses for your team' });
    this.startSubscriptionLink = page.getByRole('link', { name: 'Start a subscription' });
    this.comparisonTable = page.getByRole('table');
    this.faqItems = page.locator('details');
  }

  async open() {
    return this.goto(ROUTES.FOR_COMPANIES);
  }

  async selectMonthlyBilling() {
    await this.monthlyTab.click();
  }

  async selectAnnualBilling() {
    await this.annualTab.click();
  }
}

module.exports = { ForCompaniesPage };
