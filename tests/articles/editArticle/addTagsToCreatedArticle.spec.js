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

test.describe('Add tags to an article on edit', () => {
  testParameters.forEach(({ tagsNumber, testNameEnding }) => {
    test(`Add ${testNameEnding} to an article on edit`, async ({
      page,
      user,
      viewArticlePage,
      logger,
    }) => {
      const article = generateNewArticleData(logger);
      const { tags } = generateNewArticleData(logger, tagsNumber);
      const editArticlePage = new EditArticlePage(page);

      await signUpUser(page, user);
      await createArticle(page, article);

      await viewArticlePage.clickEditArticleButton();
      await editArticlePage.fillTagsField(tags);
      await editArticlePage.clickUpdateArticleButton();

      await viewArticlePage.waitForUrl(article.url);
      await viewArticlePage.reload();
      await viewArticlePage.assertArticleTitleIsVisible(article.title);
      await viewArticlePage.assertArticleTagsAreVisible(tags);
    });
  });
});
