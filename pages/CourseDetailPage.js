const { BasePage } = require('./BasePage');

class CourseDetailPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1 });
    this.breadcrumbNav = page.getByRole('navigation', { name: 'Breadcrumb' });
    this.sidebar = page.getByRole('complementary');

    // Paid course controls
    this.buyNowButton = page.locator('#buyNowBtn');
    this.addToCartButton = page.locator('button.js-incubate-add-to-cart');

    // Free course control (scoped to sidebar to avoid duplicate bottom CTA)
    this.enrolForFreeSidebarLink = this.sidebar.getByRole('link', { name: 'Enrol for free' });

    // Curriculum & related courses
    this.curriculumHeading = page.getByRole('heading', { name: 'Curriculum' });
    this.expandAllModulesButton = page.locator('#expandAll');
    this.moduleAccordions = page.locator('details');
    this.relatedCoursesHeading = page.getByRole('heading', { name: 'Related courses' });
    this.relatedCourseLinks = page.locator('a[href*="/courses/"]');
  }

  /**
   * Open a course detail page by slug or full path.
   * @param {string} slugOrPath
   */
  async open(slugOrPath) {
    const path = slugOrPath.startsWith('/') ? slugOrPath : `/courses/${slugOrPath}`;
    return this.goto(path);
  }

  async expandAllModules() {
    await this.expandAllModulesButton.click();
  }

  async goToMarketplaceViaBreadcrumb() {
    await this.breadcrumbNav.getByRole('link', { name: 'Marketplace' }).click();
  }

  async goToHomeViaBreadcrumb() {
    await this.breadcrumbNav.getByRole('link', { name: 'Home' }).click();
  }
}

module.exports = { CourseDetailPage };
