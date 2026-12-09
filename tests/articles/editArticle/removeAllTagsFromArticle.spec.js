import { test } from '../../_fixtures/fixtures';
import { generateNewArticleData } from '../../../src/common/testData/generateNewArticleData';
import { createArticle } from '../../../src/ui/actions/articles/createArticle';
import { signUpUser } from '../../../src/ui/actions/auth/signUpUser';
import { EditArticlePage } from '../../../src/ui/pages/article/EditArticlePage';

const testParameters = [
  { tagsNumber: 1, testNameEnding: 'one tag' },
  { tagsNumber: 2, testNameEnding: 'two tags' },
  { tagsNumber: 5, testNameEnding: 'five tags' },
];

testParameters.forEach(({ tagsNumber, testNameEnding }) => {
  test.describe('Remove all tags from an article', () => {
    // Waiting for the server cache (ISR) to refresh takes extra time
    test.describe.configure({ timeout: 60000 });

    let article;

    test.beforeEach(async ({ page, user, logger }) => {
      article = generateNewArticleData(logger, tagsNumber);

      await signUpUser(page, user);
      await createArticle(page, article);
    });

    test(`Remove all tags from an article with ${testNameEnding}`, async ({
      page,
      viewArticlePage,
    }) => {
      const editArticlePage = new EditArticlePage(page);

      await viewArticlePage.open(article.url);
      await viewArticlePage.clickEditArticleLink();

      await editArticlePage.assertTitleFieldHasValue(article.title);
      await editArticlePage.assertTagsAreVisible(article.tags);
      await editArticlePage.removeTags(article.tags);
      await editArticlePage.assertNoTagsAreVisible();
      await editArticlePage.clickUpdateArticleButton();

      await viewArticlePage.assertPageIsOpened();
      await viewArticlePage.assertArticleHasOnlyTagsAfterReload(
        article.title,
        [],
      );
    });
  });
});
