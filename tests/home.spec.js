const { test, expect } = require('../fixtures/testFixtures');

test.describe('Home Page E2E Flows', () => {
  test.beforeEach(async ({ homePage }) => {
    const response = await homePage.open();
    expect(response?.status()).toBe(200);
  });

  test('renders hero section, value proposition, and core sections', async ({ homePage, page }) => {
    await expect(page).toHaveTitle(/Incubate by Salesplat/i);
    await expect(homePage.heroHeading).toBeVisible();
    await expect(homePage.heroHeading).toContainText(/Grow Your Revenue Skills/i);
    await expect(homePage.fourPathsHeading).toBeVisible();
    await expect(homePage.newestCoursesHeading).toBeVisible();
    await expect(homePage.faqHeading).toBeVisible();
    await expect(homePage.footerCopyright).toBeVisible();
  });

  test('navigates to Marketplace via primary Pro hero CTA', async ({ homePage, page }) => {
    await homePage.clickHeroProCta();
    await expect(page).toHaveURL(/\/marketplace/);
    await expect(page).toHaveTitle(/Marketplace/i);
  });

  test('navigates to RETAIN tiers via Beginner hero CTA', async ({ homePage, page }) => {
    await homePage.clickHeroBeginnerCta();
    await expect(page).toHaveURL(/\/retain\/tiers/);
    await expect(page).toHaveTitle(/RETAIN Tiers/i);
  });

  test('displays Newest Courses carousel and opens a course detail page', async ({ homePage, page }) => {
    const cardCount = await homePage.courseCards.count();
    expect(cardCount).toBeGreaterThan(0);

    const viewport = page.viewportSize();
    if (viewport && viewport.width >= 1024) {
      await expect(homePage.carouselScrollRight).toBeVisible();
      await homePage.scrollNewestCoursesRight();
      await homePage.scrollNewestCoursesLeft();
    }

    await homePage.openFirstCourseCard();
    await expect(page).toHaveURL(/\/courses\//);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('expands and collapses FAQ accordion items', async ({ homePage }) => {
    const faqDetails = await homePage.toggleDetailsAccordion(/Which path should I choose/i);
    await expect(faqDetails).toHaveAttribute('open', '');

    await homePage.toggleDetailsAccordion(/Which path should I choose/i);
    await expect(faqDetails).not.toHaveAttribute('open', '');
  });

  test('supports mobile navigation menu on small viewports', async ({ homePage, page }) => {
    const viewport = page.viewportSize();
    test.skip(!viewport || viewport.width >= 1024, 'Mobile menu toggle only displays below lg breakpoint');

    await expect(homePage.mobileMenuToggle).toBeVisible();
    await homePage.openMobileMenu();
    await expect(page.getByRole('link', { name: 'Courses', exact: true }).first()).toBeVisible();
  });
});
