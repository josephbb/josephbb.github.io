import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    date: z.coerce.date(),
    /** Optional display label when the exact day is unknown (e.g. "Early 2025"). */
    date_label: z.string().optional(),
    title: z.string().optional(),
    url: z.url().optional(),
    type: z
      .enum(['Press', 'Paper', 'Report', 'Talk', 'Appointment', 'Grant', 'Teaching'])
      .optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    /** Optional social card / feature image (site-root path, e.g. /assets/img/og/slug.jpg). */
    image: z.string().optional(),
    /** Optional sharing image, independent of the visible feature image. */
    social_image: z.string().optional(),
    listing_art: z
      .object({
        src: z.string(),
        alt: z.string(),
        credit: z.string(),
      })
      .optional(),
    /** Optional caption shown under the feature image. */
    image_caption: z.string().optional(),
    tags: z.array(z.string()).default([]),
    /** Hide the contents sidebar for posts that need room for wide graphics. */
    show_toc: z.boolean().default(true),
  }),
});

// Drafts are available to the local dev server, never to production builds.
const blogDrafts = defineCollection({
  loader: import.meta.env.DEV
    ? glob({ pattern: '**/*.{md,mdx}', base: './drafts/blog' })
    : {
        name: 'exclude-blog-drafts',
        load: async ({ store }) => {
          store.clear();
        },
      },
  schema: blog.schema,
});

const themes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/themes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
  }),
});

export const collections = { news, blog, blogDrafts, themes };
