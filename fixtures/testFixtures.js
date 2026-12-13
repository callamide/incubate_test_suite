const base = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { MarketplacePage } = require('../pages/MarketplacePage');
const { CourseDetailPage } = require('../pages/CourseDetailPage');
const { CohortsPage } = require('../pages/CohortsPage');
const { RetainTiersPage } = require('../pages/RetainTiersPage');
const { ForCompaniesPage } = require('../pages/ForCompaniesPage');
const { ForumsPage } = require('../pages/ForumsPage');
const { LoginPage } = require('../pages/LoginPage');

const test = base.test.extend({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  marketplacePage: async ({ page }, use) => {
    await use(new MarketplacePage(page));
  },
  courseDetailPage: async ({ page }, use) => {
    await use(new CourseDetailPage(page));
  },
  cohortsPage: async ({ page }, use) => {
    await use(new CohortsPage(page));
  },
  retainTiersPage: async ({ page }, use) => {
    await use(new RetainTiersPage(page));
  },
  forCompaniesPage: async ({ page }, use) => {
    await use(new ForCompaniesPage(page));
  },
  forumsPage: async ({ page }, use) => {
    await use(new ForumsPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

module.exports = {
  test,
  expect: base.expect,
};
