const { test, expect } = require('../fixtures/testFixtures');

test.describe('Marketplace Discovery, Search, and Filtering', () => {
  test.beforeEach(async ({ marketplacePage }) => {
    const response = await marketplacePage.open();
    expect(response?.status()).toBe(200);
  });

  test('loads marketplace catalog with search, filters, and courses', async ({ marketplacePage, page }) => {
    await expect(page).toHaveTitle(/Marketplace/i);
    await expect(marketplacePage.heroSearchInput).toBeVisible();
    await expect(marketplacePage.filterForm).toBeVisible();
    await expect(marketplacePage.learningHubNav).toBeVisible();

    const courseCount = await marketplacePage.courseLinks.count();
    expect(courseCount).toBeGreaterThan(0);
  });

  test('searches courses from hero search form', async ({ marketplacePage, page }) => {
    await marketplacePage.searchCourses('Sales');
    await expect(page).toHaveURL(/q=Sales/i);
    await expect(marketplacePage.heroSearchInput).toHaveValue('Sales');
  });

  test('filters courses by skill category chip', async ({ marketplacePage, page }) => {
    await marketplacePage.clickSkillChip('Marketing');
    await expect(page).toHaveURL(/category=Marketing/i);
  });

  test('switches Learning hub tabs', async ({ marketplacePage, page }) => {
    await marketplacePage.selectLearningHubTab('Recommended');
    await expect(page).toHaveURL(/tab=recommended/i);

    await marketplacePage.selectLearningHubTab('Upcoming');
    await expect(page).toHaveURL(/tab=upcoming/i);
  });

  test('applies Free only filter and sorts by price ascending', async ({ marketplacePage, page }) => {
    await marketplacePage.toggleFreeOnly();
    await expect(page).toHaveURL(/free=/i);
    await expect(marketplacePage.freeOnlyCheckbox).toBeChecked();

    await marketplacePage.sortBy('price_asc');
    await expect(page).toHaveURL(/sort=price_asc/i);
  });

  test('navigates across catalog pagination pages', async ({ marketplacePage, page }) => {
    await expect(marketplacePage.paginationNav).toBeVisible();
    await marketplacePage.goToPage(2);
    await expect(page).toHaveURL(/page=2/);
    const courseCount = await marketplacePage.courseLinks.count();
    expect(courseCount).toBeGreaterThan(0);
  });

  test('opens a course detail page from the marketplace listing', async ({ marketplacePage, page }) => {
    await marketplacePage.openFirstCourse();
    await expect(page).toHaveURL(/\/courses\//);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
});
