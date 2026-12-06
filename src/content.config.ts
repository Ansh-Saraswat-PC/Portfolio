import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string().trim().min(1)),
    draft: z.boolean().default(false),
    heroImage: z.string().regex(/^\/(?!\/)[^\\\s]+$/, 'Use a root-relative image path').optional(),
  }).strict(),
});

export const collections = { blog };
