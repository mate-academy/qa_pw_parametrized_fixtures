import { expect, testStep } from '../../common/pwHelpers/pw';

export class HomePage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.yourFeedTab = page.getByText('Your Feed', { exact: true });
    this.newArticleLink = page.getByRole('link', { name: 'New Article' });
    this.articlePreviews = page.locator('.article-preview');
  }

  articlePreviewTitle(title) {
    return this.articlePreviews.getByRole('heading', { name: title });
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  async open() {
    await this.step(`Open 'Home' page`, async () => {
      await this.page.goto('/');
    });
  }

  async clickNewArticleLink() {
    await this.step(`Click the 'New Article' link`, async () => {
      await this.newArticleLink.click();
    });
  }

  async clickYourFeedTab() {
    await this.step(`Click the 'Your Feed' tab`, async () => {
      await this.yourFeedTab.click();
      await expect(this.yourFeedTab).toHaveClass(/active/);
    });
  }

  async assertYourFeedTabIsVisible() {
    await this.step(`Assert the 'Your Feed' tab is visible`, async () => {
      await expect(this.yourFeedTab).toBeVisible();
    });
  }

  async assertFeedHasArticlesCount(count) {
    await this.step(`Assert the feed has ${count} article(s)`, async () => {
      await expect(this.articlePreviews).toHaveCount(count);
    });
  }

  async assertArticleIsVisibleInFeed(title) {
    await this.step(`Assert '${title}' is in the feed`, async () => {
      await expect(this.articlePreviewTitle(title)).toBeVisible();
    });
  }
}
