const { test, expect } = require('../fixtures/testFixtures');
const { ROUTES } = require('../utils/testData');

test.describe('Top Navigation & Unauthenticated Auth Guards', () => {
  test('navigates across primary desktop header routes from Home', async ({ homePage, page }) => {
    const navCases = [
      { link: 'Courses', expectedUrl: /\/marketplace/ },
      { link: 'Cohorts', expectedUrl: /\/cohorts/ },
      { link: 'Retain', expectedUrl: /\/retain\/tiers/ },
      { link: 'For companies', expectedUrl: /\/for-companies/ },
      { link: 'Forums', expectedUrl: /\/forums/ },
    ];

    for (const nav of navCases) {
      await homePage.open();
      await homePage.clickHeaderNavLink(nav.link);
      await expect(page).toHaveURL(nav.expectedUrl);
    }
  });

  test('redirects unauthenticated users from /cart to /login', async ({ page, loginPage }) => {
    await page.goto(ROUTES.CART, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('redirects unauthenticated users from /panel to /login', async ({ page, loginPage }) => {
    await page.goto(ROUTES.PANEL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.heading).toBeVisible();
  });

  test('renders login form controls, password visibility toggle, and auth links', async ({ loginPage }) => {
    await loginPage.open();
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');

    await loginPage.togglePasswordVisibility();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');

    await expect(loginPage.rememberMeCheckbox).toBeVisible();
    await expect(loginPage.forgotPasswordLink).toHaveAttribute('href', /\/forget-password/);
    await expect(loginPage.signupLink).toHaveAttribute('href', /\/register/);
    await expect(loginPage.corporateSignupLink).toHaveAttribute('href', /\/corporate\/sign-up/);
  });
});
