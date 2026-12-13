const { BasePage } = require('./BasePage');
const { ROUTES } = require('../utils/testData');

class MarketplacePage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.heroHeading = page.getByRole('heading', { level: 1 });

    // Hero search form (scoped to avoid conflict with #marketplaceFilters select[name="category"])
    this.heroSearchInput = page.getByPlaceholder(/Search courses/i);
    this.heroSearchForm = page.locator('form').filter({ has: this.heroSearchInput });
    this.heroCategorySelect = this.heroSearchForm.locator('select[name="category"]');
    this.heroSearchButton = this.heroSearchForm.getByRole('button', { name: 'Search' });

    // Learning hub tabs
    this.learningHubNav = page.getByRole('navigation', { name: 'Learning hub' });

    // Filter bar
    this.filterForm = page.locator('#marketplaceFilters');
    this.filterCategorySelect = this.filterForm.locator('select[name="category"]');
    this.filterTypeSelect = this.filterForm.locator('select[name="type"]');
    this.filterPriceSelect = this.filterForm.locator('select[name="price"]');
    this.freeOnlyCheckbox = page.getByRole('checkbox', { name: 'Free only' });
    this.freeOnlyToggleLabel = this.filterForm
      .locator('label')
      .filter({ has: page.locator('input[name="free"]') })
      .first();
    this.filterSortSelect = this.filterForm.locator('select[name="sort"]');

    // Courses & Pagination
    this.courseLinks = page.locator('a[href*="/courses/"]');
    this.paginationNav = page.getByRole('navigation', { name: 'Pagination' });
    this.nextPageLink = this.paginationNav.getByRole('link', { name: /Next page/i });
  }

  async open(queryString = '') {
    return this.goto(`${ROUTES.MARKETPLACE}${queryString}`);
  }

  /**
   * Perform a search via the hero search form.
   * @param {string} query
   * @param {string} [category]
   */
  async searchCourses(query, category) {
    await this.heroSearchInput.fill(query);
    if (category !== undefined) {
      await this.heroCategorySelect.selectOption(category);
    }
    await Promise.all([
      this.page.waitForLoadState('domcontentloaded'),
      this.heroSearchButton.click(),
    ]);
  }

  /**
   * Click a skill category chip linking to /marketplace?category=...
   * @param {string} chipLabel
   */
  async clickSkillChip(chipLabel) {
    await this.page
      .locator('a[href*="/marketplace?category="]')
      .filter({ hasText: chipLabel })
      .first()
      .click();
  }

  /**
   * Click a tab in the Learning hub navigation bar.
   * @param {string} tabName
   */
  async selectLearningHubTab(tabName) {
    await this.learningHubNav.getByRole('link', { name: tabName, exact: true }).click();
  }

  /**
   * Apply a price filter from the filter bar.
   * @param {string} value - e.g. 'free', 'under_25k', '25k_50k', 'over_50k'
   */
  async filterByPrice(value) {
    await Promise.all([
      this.page.waitForURL(/price=/),
      this.filterPriceSelect.selectOption(value),
    ]);
  }

  /**
   * Apply a sort order from the filter bar.
   * @param {string} value - e.g. 'price_asc', 'price_desc', 'rating'
   */
  async sortBy(value) {
    await Promise.all([
      this.page.waitForURL(/sort=/),
      this.filterSortSelect.selectOption(value),
    ]);
  }

  /**
   * Toggle the Free only filter checkbox.
   */
  async toggleFreeOnly() {
    await Promise.all([
      this.page.waitForURL(/free=/),
      this.freeOnlyToggleLabel.click(),
    ]);
  }

  /**
   * Navigate to a specific page number in pagination.
   * @param {number} pageNum
   */
  async goToPage(pageNum) {
    await Promise.all([
      this.page.waitForURL(new RegExp(`page=${pageNum}`)),
      this.paginationNav.getByRole('link', { name: new RegExp(`Go to page ${pageNum}`, 'i') }).click(),
    ]);
  }

  async openFirstCourse() {
    const first = this.courseLinks.first();
    const href = await first.getAttribute('href');
    await first.click();
    return href;
  }
}

module.exports = { MarketplacePage };
