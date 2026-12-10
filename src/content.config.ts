import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { groupSlugs } from './data/groups';

const checklistItem = z.object({
  /** Stable id, used to save the tick in the reader's browser. Never change it once live. */
  id: z.string().regex(/^[a-z0-9-]+$/),
  /** Starts with a verb, worded positively */
  label: z.string(),
  /** Optional extra line under the label. Do not put a word to know here. */
  note: z.string().optional(),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    /** Short form for the breadcrumb, such as "Selling an old device" */
    shortTitle: z.string().optional(),
    group: z.enum(groupSlugs),
    secondGroup: z.enum(groupSlugs).optional(),
    /** Who it's for. Shown on guide cards. Starts "For anyone who..." */
    forWho: z.string(),
    /** Opening paragraph on the guide page */
    summary: z.string(),
    /** Shown as a tag, such as "About 40 minutes" */
    timeEstimate: z.string(),
    mostImportantStep: z.string(),
    steps: z
      .array(
        z.object({
          heading: z.string().optional(),
          items: z.array(checklistItem).min(1),
        }),
      )
      .min(1),
    /** Optional tip shown under the steps */
    tip: z.string().optional(),
    wordsToKnow: z.array(reference('terms')).default([]),
    askForHelp: z.string(),
    sources: z
      .array(
        z.object({
          title: z.string(),
          url: z.url().optional(),
        }),
      )
      .default([]),
    /** Leave out until every step has been checked against its sources */
    lastChecked: z.coerce.date().optional(),
    /** Everyday ways people describe this situation. For search. */
    phrasings: z.array(z.string()).default([]),
    /** Position among "Guides people start with" on the home page. Lower comes first. */
    featured: z.number().int().optional(),
  }),
});

const terms = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/terms' }),
  schema: z.object({
    title: z.string(),
    /** One or two plain sentences */
    meaning: z.string(),
    example: z.string().optional(),
    otherNames: z.array(z.string()).default([]),
    guides: z.array(reference('guides')).default([]),
  }),
});

export const collections = { guides, terms };
