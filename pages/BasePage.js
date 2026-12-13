class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.footerCopyright = page.getByText(/Salesplat Technologies Limited\. All rights reserved/i);
    this.brandLogo = page.getByRole('link', { name: /incubate by Salesplat/i }).first();
    this.mobileMenuToggle = page.getByRole('button', { name: 'Open menu' });
    this.cartLink = page.getByRole('link', { name: /Cart,/i }).first();
    this.signInLink = page.getByRole('link', { name: 'Sign In' }).first();
  }

  /**
   * Navigate to a relative path or full URL and wait for DOM load.
   * @param {string} path
   */
  async goto(path = '/') {
    const response = await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    return response;
  }

  /**
   * Toggle a native <details> accordion item by matching its <summary> text.
   * @param {string | RegExp} summaryText
   */
  async toggleDetailsAccordion(summaryText) {
    const details = this.page
      .locator('details')
      .filter({ has: this.page.locator('summary', { hasText: summaryText }) })
      .first();
    await details.locator('summary').click();
    return details;
  }

  /**
   * Click a link inside the primary header navigation.
   * @param {string} linkName
   */
  async clickHeaderNavLink(linkName) {
    await this.page.getByRole('link', { name: linkName, exact: true }).first().click();
  }

  /**
   * Open the compact/mobile navigation drawer if the toggle button is visible.
   */
  async openMobileMenu() {
    await this.mobileMenuToggle.click();
  }

  async getTitle() {
    return this.page.title();
  }

  getUrl() {
    return this.page.url();
  }
}

module.exports = { BasePage };
