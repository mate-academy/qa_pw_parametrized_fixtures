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
  test.describe('Add tags to an article on edit', () => {
    // Waiting for the server cache (ISR) to refresh takes extra time
    test.describe.configure({ timeout: 60000 });

    let article;

    test.beforeEach(async ({ page, user, logger }) => {
      article = generateNewArticleData(logger);

      await signUpUser(page, user);
      await createArticle(page, article);
    });

    test(`Add ${testNameEnding} to an article on edit`, async ({
      page,
      viewArticlePage,
      logger,
    }) => {
      const editArticlePage = new EditArticlePage(page);
      const newTags = generateNewArticleData(logger, tagsNumber).tags;

      await viewArticlePage.open(article.url);
      await viewArticlePage.clickEditArticleLink();

      await editArticlePage.assertTitleFieldHasValue(article.title);
      await editArticlePage.fillTagsField(newTags);
      await editArticlePage.assertTagsAreVisible(newTags);
      await editArticlePage.clickUpdateArticleButton();

      await viewArticlePage.assertPageIsOpened();
      await viewArticlePage.assertArticleHasOnlyTagsAfterReload(
        article.title,
        newTags,
      );
    });
  });
});
