import { test } from '../../_fixtures/fixtures';
import { HomePage } from '../../../src/ui/pages/HomePage';
import { ViewArticlePage } from '../../../src/ui/pages/article/ViewArticlePage';
import { createArticle } from '../../../src/ui/actions/articles/createArticle';
import { signUpUser } from '../../../src/ui/actions/auth/signUpUser';

test.use({ contextsNumber: 3, usersNumber: 3 });

test.beforeEach(
  async ({ pages, users, articleWithoutTags, secondArticleWithoutTags }) => {
    await signUpUser(pages[0], users[0], 1);
    await signUpUser(pages[1], users[1], 2);
    await signUpUser(pages[2], users[2], 3);

    await createArticle(pages[0], articleWithoutTags, 1);
    await createArticle(pages[1], secondArticleWithoutTags, 2);
  },
);

test('View articles from two different users in Your Feed', async ({
  pages,
  users,
  articleWithoutTags,
  secondArticleWithoutTags,
}) => {
  const viewArticlePage = new ViewArticlePage(pages[2], 3);
  const homePage = new HomePage(pages[2], 3);

  await viewArticlePage.open(articleWithoutTags.url);
  await viewArticlePage.clickFollowUserButton(users[0].username);

  await viewArticlePage.open(secondArticleWithoutTags.url);
  await viewArticlePage.clickFollowUserButton(users[1].username);

  await homePage.open();
  await homePage.assertYourFeedTabIsVisible();

  await homePage.assertArticleTitleIsVisible(articleWithoutTags.title);
  await homePage.assertArticleTitleIsVisible(secondArticleWithoutTags.title);
  await homePage.assertArticleAuthorNameIsVisible(users[0].username);
  await homePage.assertArticleAuthorNameIsVisible(users[1].username);
});
