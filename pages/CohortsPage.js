const { BasePage } = require('./BasePage');
const { ROUTES } = require('../utils/testData');

class CohortsPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1, name: /Cohort-Based Programs/i });
    this.programLinks = page.locator('a[href*="/cohorts/"]');
  }

  async open() {
    return this.goto(ROUTES.COHORTS);
  }

  /**
   * Get the CTA link for a cohort program by slug.
   * @param {string} slug
   */
  getProgramLink(slug) {
    return this.page.locator(`a[href$="/cohorts/${slug}"]`).first();
  }

  /**
   * Navigate to a cohort program detail page by slug.
   * @param {string} slug
   */
  async openProgram(slug) {
    await this.getProgramLink(slug).click();
  }
}

module.exports = { CohortsPage };
