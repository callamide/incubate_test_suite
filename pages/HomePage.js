const { BasePage } = require('./BasePage');
const { ROUTES } = require('../utils/testData');

class HomePage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.heroHeading = page.getByRole('heading', { level: 1 });
    this.heroProCta = page.getByRole('link', { name: /Are you a Pro\? Choose a Learning Path/i });
    this.heroBeginnerCta = page.getByRole('link', { name: /Are you a Beginner\? Join RETAIN/i });
    this.exploreMarketplaceCta = page.getByRole('link', { name: /Explore Marketplace/i }).first();

    // Four learning paths section
    this.fourPathsHeading = page.getByRole('heading', {
      name: /How Incubate Grows Revenue/i,
    });
    this.viewCohortsLink = page.getByRole('link', { name: /View cohort programs/i });
    this.forCompaniesPathLink = page.getByRole('link', { name: /Grow your company's revenue/i });

    // Newest courses carousel
    this.newestCoursesHeading = page.getByRole('heading', { name: 'Newest Courses' });
    this.carouselScrollLeft = page.getByRole('button', { name: 'Scroll left' });
    this.carouselScrollRight = page.getByRole('button', { name: 'Scroll right' });
    this.courseCards = page.locator('a[href*="/courses/"]');

    // FAQ section
    this.faqHeading = page.getByRole('heading', { name: 'Frequently asked questions' });
    this.faqItems = page.locator('details');
  }

  async open() {
    return this.goto(ROUTES.HOME);
  }

  async clickHeroProCta() {
    await this.heroProCta.click();
  }

  async clickHeroBeginnerCta() {
    await this.heroBeginnerCta.click();
  }

  async openFirstCourseCard() {
    const firstCard = this.courseCards.first();
    const href = await firstCard.getAttribute('href');
    await firstCard.click();
    return href;
  }

  async scrollNewestCoursesRight() {
    await this.carouselScrollRight.click();
  }

  async scrollNewestCoursesLeft() {
    await this.carouselScrollLeft.click();
  }
}

module.exports = { HomePage };
