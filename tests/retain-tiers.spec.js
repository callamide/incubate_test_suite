const { test, expect } = require('../fixtures/testFixtures');
const { RETAIN_TIERS } = require('../utils/testData');

test.describe('RETAIN Tiers Page Flows', () => {
  test.beforeEach(async ({ retainTiersPage }) => {
    const response = await retainTiersPage.open();
    expect(response?.status()).toBe(200);
  });

  test('renders tracks, tier comparison cards, and default Quick Enrol selection', async ({
    retainTiersPage,
    page,
  }) => {
    await expect(page).toHaveTitle(/RETAIN Tiers/i);
    await expect(retainTiersPage.heading).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Tech Sales' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'HR Management' })).toBeVisible();

    await expect(retainTiersPage.getTierRadio(RETAIN_TIERS.PRACTICE.label)).toBeChecked();
    await expect(retainTiersPage.quickEnrolSubmitButton).toBeVisible();

    await expect(retainTiersPage.getChooseTierButton(RETAIN_TIERS.KNOWLEDGE.buttonName)).toBeVisible();
    await expect(retainTiersPage.getChooseTierButton(RETAIN_TIERS.PRACTICE.buttonName)).toBeVisible();
    await expect(retainTiersPage.getChooseTierButton(RETAIN_TIERS.MASTERY.buttonName)).toBeVisible();
  });

  test('allows switching tier selection in the Quick Enrol form', async ({ retainTiersPage }) => {
    await retainTiersPage.selectQuickEnrolTier(RETAIN_TIERS.KNOWLEDGE.label);
    await expect(retainTiersPage.getTierRadio(RETAIN_TIERS.KNOWLEDGE.label)).toBeChecked();

    await retainTiersPage.selectQuickEnrolTier(RETAIN_TIERS.MASTERY.label);
    await expect(retainTiersPage.getTierRadio(RETAIN_TIERS.MASTERY.label)).toBeChecked();
  });

  test('toggles FAQ accordion items', async ({ retainTiersPage }) => {
    const faq = await retainTiersPage.toggleDetailsAccordion(/Can I pay in instalments/i);
    await expect(faq).toHaveAttribute('open', '');

    await retainTiersPage.toggleDetailsAccordion(/Can I pay in instalments/i);
    await expect(faq).not.toHaveAttribute('open', '');
  });
});
