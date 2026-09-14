import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";

export const BLOG_PATH = "src/content/posts";

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(config.site.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
      hideEditPost: z.boolean().optional(),
      timezone: z.string().optional(),
      // --- Research metadata (all optional; non-research posts omit them) ---
      project: z.string().optional(), // e.g. "P06"
      question: z.string().optional(), // one-line research question
      headline: z.string().optional(), // headline finding
      status: z
        .enum([
          "in-sample",
          "validated",
          "negative-result",
          "finding",
          "study",
          "infra",
        ])
        .optional(),
      version: z.string().optional(),
      dataSources: z.array(z.string()).optional(),
      repo: z.string().optional(), // link to the project source
      notebook: z.string().optional(), // link to the analysis notebook
      dashboard: z.string().optional(), // link to the live dashboard page
      // --- Editorial presentation (all optional) ---
      /** Lead figure, shown as the card thumbnail and the featured image. */
      heroImage: image().optional(),
      /** Series membership, e.g. { name: "Backtest Overfitting", part: 1, of: 2 } */
      series: z
        .object({
          name: z.string(),
          part: z.number().int().positive(),
          of: z.number().int().positive().optional(),
        })
        .optional(),
      /** Up to four headline numbers shown under the title. */
      keyNumbers: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .max(4)
        .optional(),
      /** Two-to-four one-line takeaways for the article sidebar. */
      takeaways: z.array(z.string()).max(4).optional(),
    }),
});

export const CATALYST_PATH = "src/content/catalysts";

const catalysts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${CATALYST_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(config.site.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["market-catalyst"]),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
      timezone: z.string().optional(),
      // --- Catalyst metadata (all optional) ---
      ticker: z.string().optional(), // e.g. "MRNA"
      /** The one-day move, as displayed, e.g. "+177%". */
      move: z.string().optional(),
      eventDate: z.date().optional(), // date of the market event itself
      sources: z
        .array(z.object({ label: z.string(), url: z.string() }))
        .optional(),
      heroImage: image().optional(),
      keyNumbers: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .max(4)
        .optional(),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

export const collections = { posts, catalysts, pages };
