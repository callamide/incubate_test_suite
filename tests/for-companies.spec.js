const { test, expect } = require('../fixtures/testFixtures');

test.describe('For Companies (B2B) Page Flows', () => {
  test.beforeEach(async ({ forCompaniesPage }) => {
    const response = await forCompaniesPage.open();
    expect(response?.status()).toBe(200);
  });

  test('renders corporate training models, comparison table, and billing tabs', async ({
    forCompaniesPage,
    page,
  }) => {
    await expect(page).toHaveTitle(/For companies/i);
    await expect(forCompaniesPage.heading).toBeVisible();
    await expect(forCompaniesPage.monthlyTab).toBeVisible();
    await expect(forCompaniesPage.annualTab).toBeVisible();
    await expect(forCompaniesPage.comparisonTable).toBeVisible();
    await expect(forCompaniesPage.startSubscriptionLink).toBeVisible();
  });

  test('switches between Monthly and Annual billing tabs', async ({ forCompaniesPage }) => {
    await forCompaniesPage.selectMonthlyBilling();
    await expect(forCompaniesPage.monthlyTab).toBeVisible();

    await forCompaniesPage.selectAnnualBilling();
    await expect(forCompaniesPage.annualTab).toBeVisible();
  });

  test('navigates to Marketplace via Choose courses for your team CTA', async ({
    forCompaniesPage,
    page,
  }) => {
    await forCompaniesPage.chooseCoursesLink.click();
    await expect(page).toHaveURL(/\/marketplace/);
  });

  test('expands corporate FAQ accordion item', async ({ forCompaniesPage }) => {
    const faq = await forCompaniesPage.toggleDetailsAccordion(/Can we mix the two models/i);
    await expect(faq).toHaveAttribute('open', '');
  });
});
