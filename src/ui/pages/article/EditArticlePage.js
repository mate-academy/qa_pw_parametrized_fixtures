import { expect, testStep } from '../../../common/pwHelpers/pw';

export class EditArticlePage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.articleTitleHeader = page.getByRole('heading');
    this.titleField = page.getByPlaceholder('Article Title');
    this.tagField = page.getByPlaceholder('Enter tags');
    this.tagPills = page.locator('.tag-list .tag-pill');
    this.updateArticleButton = page.getByRole('button', {
      name: 'Update Article',
    });
  }

  tagPill(tagName) {
    return this.tagPills.filter({ hasText: new RegExp(`^${tagName}$`) });
  }

  removeTagIcon(tagName) {
    return this.tagPill(tagName).locator('.ion-close-round');
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  async assertTitleFieldHasValue(title) {
    await this.step(`Assert the 'Title' field is filled`, async () => {
      await expect(this.titleField).toHaveValue(title);
    });
  }

  async fillTagsField(tags) {
    await this.step(`Fill the 'Tags' field`, async () => {
      for (let i = 0; i < tags.length; i++) {
        await this.tagField.fill(tags[i]);
        await this.page.keyboard.press('Enter');
      }
    });
  }

  async removeTags(tags) {
    await this.step(`Remove tags from the article`, async () => {
      for (let i = 0; i < tags.length; i++) {
        await this.removeTagIcon(tags[i]).click();
      }
    });
  }

  async clickUpdateArticleButton() {
    await this.step(`Click the 'Update Article' button`, async () => {
      await this.updateArticleButton.click();
    });
  }

  async assertTagsAreVisible(tags) {
    await this.step(`Assert the tags are shown in the editor`, async () => {
      await expect(this.tagPills).toHaveCount(tags.length);

      for (let i = 0; i < tags.length; i++) {
        await expect(this.tagPill(tags[i])).toBeVisible();
      }
    });
  }

  async assertNoTagsAreVisible() {
    await this.step(`Assert no tags are shown in the editor`, async () => {
      await expect(this.tagPills).toHaveCount(0);
    });
  }

  async assertArticleTitle(title) {
    await this.step(`Assert the article has correct title'`, async () => {
      await expect(this.articleTitleHeader).toContainText(title);
    });
  }

  async assertArticleText(text) {
    await this.step(`Assert the article has correct text'`, async () => {
      await expect(this.page.getByText(text)).toBeVisible();
    });
  }
}
