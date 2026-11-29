import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const faq = z.union([
  z.object({ q: z.string(), a: z.string() }),
  z.object({ question: z.string(), answer: z.string() }),
]);

const source = z
  .object({
    name: z.string().optional(),
    title: z.string().optional(),
    url: z.string().min(8),
    accessed: z.string().optional(),
  })
  .refine((item) => Boolean(item.name || item.title), 'Source needs a name');

const guides = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/guides',
    // Folders share filenames (en/staking-and-risk.md and es/staking-and-risk.md).
    // The id must include the language or the loader keeps only one file.
    generateId: ({ entry }) => entry.replace(/\.md$/, '').replace(/\\/g, '/'),
  }),
  schema: z.object({
    lang: z.enum(['en', 'es', 'no', 'zh', 'vi', 'ru']),
    idea: z.string(),
    slug: z.string(),
    title: z.string(),
    description: z.string(),
    updated: z.string(),
    minutes: z.number().optional(),
    order: z.number(),
    faqs: z.array(faq).optional(),
    faq: z.array(faq).optional(),
    sources: z.array(source).min(1),
  }),
});

export const collections = { guides };
