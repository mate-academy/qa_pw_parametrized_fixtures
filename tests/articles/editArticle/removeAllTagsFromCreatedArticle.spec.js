import { test } from '../../_fixtures/fixtures';
import { generateNewArticleData } from '../../../src/common/testData/generateNewArticleData';
import { signUpUser } from '../../../src/ui/actions/auth/signUpUser';
import { createArticle } from '../../../src/ui/actions/articles/createArticle';
import { EditArticlePage } from '../../../src/ui/pages/article/EditArticlePage';

const testParameters = [
  { tagsNumber: 1, testNameEnding: 'one tag' },
  { tagsNumber: 2, testNameEnding: 'two tags' },
  { tagsNumber: 5, testNameEnding: 'five tags' },
];

test.describe('Remove all tags from an article', () => {
  testParameters.forEach(({ tagsNumber, testNameEnding }) => {
    test(`Remove all tags from an article with ${testNameEnding}`, async ({
      page,
      user,
      viewArticlePage,
      logger,
    }) => {
      const article = generateNewArticleData(logger, tagsNumber);
      const editArticlePage = new EditArticlePage(page);

      await signUpUser(page, user);
      await createArticle(page, article);

      await viewArticlePage.clickEditArticleButton();
      await editArticlePage.removeAllTags();
      await editArticlePage.clickUpdateArticleButton();

      await viewArticlePage.waitForUrl(article.url);
      await viewArticlePage.reload();
      await viewArticlePage.assertArticleTitleIsVisible(article.title);
      await viewArticlePage.assertArticleTagsAreNotVisible();
    });
  });
});
