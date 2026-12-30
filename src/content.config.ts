import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({
    pattern: "**/index.{md,mdx}",
    base: "./content/blog",
    generateId: ({ entry }) => entry.replace(/\/index\.(md|mdx)$/, ""),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      description: z.string().optional(),
      imgUrl: image().optional(),
      published: z.boolean().default(false),
      author: z.string().optional(),
      authorGithub: z.string().optional(),
      authorLinkedin: z.string().optional(),
      authorImg: image().optional(),
      recommendUrl: z.string().optional(),
      recommendTitle: z.string().optional(),
    }),
});

export const collections = { blog };
