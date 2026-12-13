const { test, expect } = require('../fixtures/testFixtures');
const { COURSES } = require('../utils/testData');

test.describe('Course Detail Page Flows', () => {
  test('renders paid course details, purchase CTAs, and related courses', async ({ courseDetailPage, page }) => {
    const response = await courseDetailPage.open(COURSES.PAID.slug);
    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle(new RegExp(COURSES.PAID.title, 'i'));
    await expect(courseDetailPage.heading).toContainText(COURSES.PAID.title);
    await expect(courseDetailPage.curriculumHeading).toBeVisible();
    await expect(courseDetailPage.buyNowButton).toBeVisible();
    await expect(courseDetailPage.addToCartButton).toBeVisible();
    await expect(courseDetailPage.relatedCoursesHeading).toBeVisible();
  });

  test('expands curriculum modules and navigates back via breadcrumb', async ({ courseDetailPage, page }) => {
    await courseDetailPage.open(COURSES.PAID.slug);

    const moduleCount = await courseDetailPage.moduleAccordions.count();
    expect(moduleCount).toBeGreaterThan(0);

    if (await courseDetailPage.expandAllModulesButton.isVisible()) {
      await courseDetailPage.expandAllModules();
      await expect(courseDetailPage.moduleAccordions.first()).toHaveAttribute('open', '');
    }

    await courseDetailPage.goToMarketplaceViaBreadcrumb();
    await expect(page).toHaveURL(/\/marketplace/);
  });

  test('renders free course with Enrol for free CTA instead of paid purchase buttons', async ({
    courseDetailPage,
    page,
  }) => {
    const response = await courseDetailPage.open(COURSES.FREE.slug);
    expect(response?.status()).toBe(200);

    await expect(courseDetailPage.heading).toContainText(COURSES.FREE.title);
    await expect(courseDetailPage.enrolForFreeSidebarLink).toBeVisible();
    await expect(courseDetailPage.buyNowButton).toHaveCount(0);
    await expect(courseDetailPage.addToCartButton).toHaveCount(0);
  });
});
