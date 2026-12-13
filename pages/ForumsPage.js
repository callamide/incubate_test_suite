const { BasePage } = require('./BasePage');
const { ROUTES } = require('../utils/testData');

class ForumsPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1 });
    this.searchForm = page.locator('form[action="/forums/search"]');
    this.searchInput = page.locator('#forumSearch');
    this.searchButton = this.searchForm.getByRole('button', { name: 'Search' });
    this.featuredTopicsHeading = page.getByRole('heading', { name: 'Featured Topics' });
    this.categoryLinks = page.locator('a[href*="/forums/"][href$="/topics"]');
    this.topicLinks = page.locator('a[href*="/topics/"][href$="/posts"]');
    this.createTopicLink = page.getByRole('link', { name: 'Create a new topic' });
  }

  async open() {
    return this.goto(ROUTES.FORUMS);
  }

  /**
   * Submit a forum discussion search query.
   * @param {string} query
   */
  async searchDiscussions(query) {
    await this.searchInput.fill(query);
    await Promise.all([
      this.page.waitForURL(/\/forums\/search/),
      this.searchButton.click(),
    ]);
  }

  async openFirstCategory() {
    const first = this.categoryLinks.first();
    const href = await first.getAttribute('href');
    await first.click();
    return href;
  }

  async openFirstTopic() {
    const first = this.topicLinks.first();
    const href = await first.getAttribute('href');
    await first.click();
    return href;
  }
}

module.exports = { ForumsPage };
