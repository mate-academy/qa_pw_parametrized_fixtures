import { test as base, BrowserContext, Page } from '@playwright/test';
import { Logger } from '../../src/common/logger/Logger';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { User } from './fixtureTypes';

export const test = base.extend<
  {
    usersNumber: number;
    contextsNumber: number;
    pages: Page[];
    user: User;
    users: User[];
    infoTestLog: string;
  },
  {
    logger: Logger;
  }
>({
  usersNumber: [1, { option: true }],
  contextsNumber: [1, { option: true }],
  pages: async ({ browser, contextsNumber }, use) => {
    const contexts: BrowserContext[] = [];
    const pages: Page[] = [];

    for (let i = 0; i < contextsNumber; i++) {
      const context = await browser.newContext();

      contexts.push(context);
      pages.push(await context.newPage());
    }

    await use(pages);

    for (const context of contexts) {
      await context.close();
    }
  },
  user: async ({ logger }, use) => {
    const user = generateNewUserData(logger);

    await use(user);
  },
  users: async ({ logger, usersNumber }, use) => {
    const users: User[] = [];

    for (let i = 0; i < usersNumber; i++) {
      users.push(generateNewUserData(logger));
    }

    await use(users);
  },
  logger: [
    async ({}, use) => {
      const logger = new Logger('error');

      await use(logger);
    },
    { scope: 'worker' },
  ],
  infoTestLog: [
    async ({ logger }, use, testInfo) => {
      const indexOfTestSubfolderStart = testInfo.file.indexOf('/tests') + 7;
      const fileName = testInfo.file.substring(indexOfTestSubfolderStart);

      logger.info(`Test started: ${fileName}`);

      await use('infoTestLog');

      logger.info(`Test completed: ${fileName}`);
    },
    { scope: 'test', auto: true },
  ],
});
