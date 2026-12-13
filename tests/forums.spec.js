const { test, expect } = require('../fixtures/testFixtures');

test.describe('Community Forums Flows', () => {
  test.beforeEach(async ({ forumsPage }) => {
    const response = await forumsPage.open();
    expect(response?.status()).toBe(200);
  });

  test('renders forum search bar, featured topics, and category links', async ({ forumsPage, page }) => {
    await expect(page).toHaveTitle(/Forums/i);
    await expect(forumsPage.heading).toBeVisible();
    await expect(forumsPage.searchInput).toBeVisible();
    await expect(forumsPage.featuredTopicsHeading).toBeVisible();

    const categoryCount = await forumsPage.categoryLinks.count();
    expect(categoryCount).toBeGreaterThan(0);
  });

  test('searches discussions using the forum search form', async ({ forumsPage, page }) => {
    await forumsPage.searchDiscussions('sales');
    await expect(page).toHaveURL(/\/forums\/search\?search=sales/i);
  });

  test('navigates into a forum category', async ({ forumsPage, page }) => {
    await forumsPage.openFirstCategory();
    await expect(page).toHaveURL(/\/forums\/.*\/topics/);
  });

  test('opens a featured forum topic discussion', async ({ forumsPage, page }) => {
    const topicCount = await forumsPage.topicLinks.count();
    test.skip(topicCount === 0, 'No featured topic links available');

    await forumsPage.openFirstTopic();
    await expect(page).toHaveURL(/\/topics\/.*\/posts/);
  });
});
