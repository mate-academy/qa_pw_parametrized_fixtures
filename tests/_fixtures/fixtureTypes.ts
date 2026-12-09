export type User = {
  username: string;
  email: string;
  password: string;
};

export type Article = {
  title: string;
  description: string;
  text: string;
  tags: string[];
  url?: string;
};
