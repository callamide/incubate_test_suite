const { test, expect } = require('../fixtures/testFixtures');
const { COHORT_PROGRAMS } = require('../utils/testData');

test.describe('Cohort Programs Flows', () => {
  test.beforeEach(async ({ cohortsPage }) => {
    const response = await cohortsPage.open();
    expect(response?.status()).toBe(200);
  });

  test('lists all available cohort-based programs', async ({ cohortsPage, page }) => {
    await expect(page).toHaveTitle(/Cohort Programs/i);
    await expect(cohortsPage.heading).toBeVisible();

    for (const program of COHORT_PROGRAMS) {
      await expect(page.getByRole('heading', { name: program.name })).toBeVisible();
      await expect(cohortsPage.getProgramLink(program.slug)).toBeVisible();
    }
  });

  test('opens a cohort program detail page', async ({ cohortsPage, page }) => {
    const targetProgram = COHORT_PROGRAMS[0];
    await cohortsPage.openProgram(targetProgram.slug);

    await expect(page).toHaveURL(new RegExp(`/cohorts/${targetProgram.slug}`));
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
});
