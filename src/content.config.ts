import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const art = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/art' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      image: image(),
      alt: z.string(),
      date: z.coerce.date(),
      medium: z.string().optional(),
      size: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { art };
