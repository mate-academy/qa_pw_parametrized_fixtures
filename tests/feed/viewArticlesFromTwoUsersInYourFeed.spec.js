import { test } from '../_fixtures/fixtures';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';
import { createArticle } from '../../src/ui/actions/articles/createArticle';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { HomePage } from '../../src/ui/pages/HomePage';
import { ProfilePage } from '../../src/ui/pages/ProfilePage';

test.use({ contextsNumber: 3, usersNumber: 3 });
// Three users with sign up, articles and follows need more time
test.describe.configure({ timeout: 60000 });

let articles;

test.beforeEach(async ({ pages, users, logger }) => {
  articles = [generateNewArticleData(logger), generateNewArticleData(logger)];

  await signUpUser(pages[0], users[0], 1);
  await signUpUser(pages[1], users[1], 2);
  await signUpUser(pages[2], users[2], 3);

  await createArticle(pages[0], articles[0], 1);
  await createArticle(pages[1], articles[1], 2);

  const profilePage = new ProfilePage(pages[2], 3);

  for (let i = 0; i < 2; i++) {
    await profilePage.open(users[i].username);
    await profilePage.clickFollowButton(users[i].username);
    await profilePage.assertUnfollowButtonIsVisible(users[i].username);
  }
});

test(`See articles from two different users in 'Your Feed'`, async ({
  pages,
}) => {
  const homePage = new HomePage(pages[2], 3);

  await homePage.open();
  await homePage.clickYourFeedTab();

  await homePage.assertFeedHasArticlesCount(2);
  await homePage.assertArticleIsVisibleInFeed(articles[0].title);
  await homePage.assertArticleIsVisibleInFeed(articles[1].title);
});
