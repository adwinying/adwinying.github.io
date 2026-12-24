import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const postCollection = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/posts" }),
  schema: ({ image }) =>
    z.object({
      draft: z.boolean(),
      date: z.date(),
      tags: z.string().array(),
      thumbnail: z.union([image(), z.null()]),
      title: z.string(),
      excerpt: z.string(),
    }),
});

const talkCollection = defineCollection({
  loader: glob({ pattern: "*.yml", base: "./src/content/talks" }),
  schema: () =>
    z.object({
      title: z.string(),
      info: z.string(),
      event: z.string(),
      event_url: z.string().optional(),
    }),
});

export const collections = {
  posts: postCollection,
  talks: talkCollection,
};
