import { expect, testStep } from '../../common/pwHelpers/pw';

export class ProfilePage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
  }

  // Button name starts with an icon, so only the end of the name is matched
  followButton(username) {
    return this.page.getByRole('button', {
      name: new RegExp(`Follow ${username}$`),
    });
  }

  unfollowButton(username) {
    return this.page.getByRole('button', {
      name: new RegExp(`Unfollow ${username}$`),
    });
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  async open(username) {
    await this.step(`Open '${username}' profile page`, async () => {
      await this.page.goto(`/profile/${username}`);
    });
  }

  async clickFollowButton(username) {
    await this.step(`Click the 'Follow ${username}' button`, async () => {
      const responsePromise = this.page.waitForResponse(
        response =>
          response.url().includes(`/profiles/${username}/follow`) &&
          response.request().method() === 'POST',
      );

      await this.followButton(username).click();
      await responsePromise;
    });
  }

  async assertUnfollowButtonIsVisible(username) {
    await this.step(`Assert 'Unfollow ${username}' is visible`, async () => {
      await expect(this.unfollowButton(username)).toBeVisible();
    });
  }
}
