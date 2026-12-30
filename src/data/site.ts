export const SITE = {
  title: "Sashko Stubailo",
  author: "Sashko Stubailo",
  description:
    "CTO & co-founder at Flipturn, building tech and AI agents for EV charging, energy, and the grid. Previously at Stripe and Apollo GraphQL.",
  siteUrl: "https://sashko.dev",
  social: {
    github: "stubailo",
    linkedin: "stubailo",
  },
} as const;

export interface ExternalPost {
  url: string;
  title: string;
  description: string;
  date: Date;
  imgUrl: string;
  external: true;
}

export const EXTERNAL_POSTS: ExternalPost[] = [
  {
    url: "https://www.freecodecamp.org/news/how-to-write-a-great-technical-blog-post-414c414b67f6/",
    title: "How to write a great technical blog post",
    description: "Five steps to get from idea to polished result",
    date: new Date("2018-08-10"),
    imgUrl:
      "https://cdn-media-1.freecodecamp.org/images/1*QVTcnfXyMXivNu62IJ7JSg.jpeg",
    external: true,
  },
  {
    url: "https://www.freecodecamp.org/news/a-new-approach-to-mocking-graphql-data-1ef49de3d491/",
    title: "A new approach to mocking GraphQL data",
    description: "How we power React component tests and examples at Stripe",
    date: new Date("2018-12-11"),
    imgUrl:
      "https://cdn-media-1.freecodecamp.org/images/1*w8fFdZ3gAy7q1x_qOFB-gg.jpeg",
    external: true,
  },
];

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
