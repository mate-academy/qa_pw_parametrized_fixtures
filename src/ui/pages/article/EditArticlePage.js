import { expect, testStep } from '../../../common/pwHelpers/pw';

export class EditArticlePage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.articleTitleHeader = page.getByRole('heading');
    this.updateArticleButton = page.getByRole('button', {
      name: 'Update Article ',
    });
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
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

  async removeAllTags() {
    await this.step('Remove all tags from the article', async () => {
      const removeIcons = this.page.locator('.tag-list .ion-close-round');

      await expect(removeIcons.first()).toBeVisible();
      const tagsCount = await removeIcons.count();

      for (let i = 0; i < tagsCount; i++) {
        await removeIcons.first().click();
        await expect(removeIcons).toHaveCount(tagsCount - i - 1);
      }
    });
  }

  async clickUpdateArticleButton() {
    await this.step(`Click the 'Update Article' button`, async () => {
      await this.updateArticleButton.click();
    });
  }

  tagsField() {
    return this.page.getByPlaceholder('Enter tags');
  }

  async fillTagsField(tags = []) {
    await this.step('Fill the tags field', async () => {
      for (const tag of tags) {
        await this.tagsField().fill(tag);
        await this.tagsField().press('Enter');
      }
    });
  }
}
