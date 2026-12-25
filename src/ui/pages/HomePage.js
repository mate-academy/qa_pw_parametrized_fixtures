import { expect, testStep } from '../../common/pwHelpers/pw';

export class HomePage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.yourFeedTab = page.getByText('Your Feed');
    this.newArticleLink = page.getByRole('link', { name: 'New Article' });
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  async clickNewArticleLink() {
    await this.step(`Click the 'New Article' link`, async () => {
      await this.newArticleLink.click();
    });
  }

  async assertYourFeedTabIsVisible() {
    await this.step(`Assert the 'Your Feed' tab is visible`, async () => {
      await expect(this.yourFeedTab).toBeVisible();
    });
  }

  yourFeedArticleTitle(title) {
    return this.page.locator('h1', { hasText: title });
  }

  yourFeedAuthorName(username) {
    return this.page.getByRole('link', { name: `${username}` }).first();
  }

  async assertArticleTitleIsVisible(title) {
    await this.step(`Assert the article has correct title`, async () => {
      await expect(this.yourFeedArticleTitle(title)).toBeVisible();
    });
  }

  async assertArticleAuthorNameIsVisible(username) {
    await this.step(
      `Assert the article has correct author username`,
      async () => {
        await expect(this.yourFeedAuthorName(username)).toBeVisible();
      },
    );
  }

  async open() {
    await this.step(`Open the 'Home' page`, async () => {
      await this.page.goto('/');
    });
  }
}
