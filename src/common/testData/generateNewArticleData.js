import { faker } from '@faker-js/faker';

export function generateNewArticleData(logger, tagNumber = 0) {
  const tags = faker.helpers.uniqueArray(faker.lorem.word, tagNumber);

  const article = {
    title: faker.lorem.words(5),
    description: faker.lorem.sentence(4),
    text: faker.lorem.sentences(2),
    tags,
  };

  logger.debug(`Generated new article data: ${JSON.stringify(article)}`);

  return article;
}
