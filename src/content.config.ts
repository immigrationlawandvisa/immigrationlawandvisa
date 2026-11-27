import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const infoBlock = z.object({ heading: z.string(), text: z.string() });

const team = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/team' }),
  schema: z.object({
    firstName: z.string(),
    lastName: z.string(),
    title: z.string().optional(),
    photo: z.string(),
    photoAlt: z.string().optional(),
    order: z.number(),
    leftColumn: z.array(infoBlock).default([]),
    rightColumn: z.array(infoBlock).default([]),
  }),
});

export const collections = { team };
