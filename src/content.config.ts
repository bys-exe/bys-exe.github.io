import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const collections = {
  blog: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "src/content/blog" }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      heroImage: z.string().optional(),
    }),
  }),
  projects: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "src/content/projects" }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      github: z.url(),
      screenshots: z.array(z.string()).optional(),
    }),
  }),
  // Optional metadata for a loose image or an album folder in src/content/gallery.
  gallery: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "src/content/gallery" }),
    schema: z.object({
      title: z.string(),
      description: z.string().optional(),
      date: z.coerce.date().optional(),
      cover: z.string().optional(),
    }),
  }),
};
