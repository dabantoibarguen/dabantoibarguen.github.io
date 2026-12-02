import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { tagKeys, linkTypes, aiValues } from "./data/projects.js";
import { teachingTypes, subjectKeys } from "./data/teaching.js";

// A text that must exist in both languages.
const bilingual = z.object({ en: z.string(), es: z.string() });

// A period of years: "from" is required; "to" is optional
// (no "to" means a single year).
const periodFields = {
  from: z.number().int(),
  to: z.number().int().optional(),
};
const periodIsValid = (data) => data.to === undefined || data.to >= data.from;
const periodError = {
  message: '"to" cannot be earlier than "from"',
  path: ["to"],
};

const projects = defineCollection({
  // Every .yaml file in this folder is one project.
  // The file name becomes the project's ID (and its anchor on the page).
  loader: glob({ base: "./src/content/projects", pattern: "**/*.yaml" }),

  schema: ({ image }) =>
    z
      .object({
        title: bilingual,
        synopsis: bilingual, // shown in the collapsed row
        description: bilingual, // shown when expanded (5-7 sentences)
        ai: z.enum(aiValues), // required: none or assisted
        tags: z.array(z.enum(tagKeys)).default([]),
        ...periodFields,
        link: z
          .object({ type: z.enum(linkTypes), url: z.string().url() })
          .optional(),
        images: z
          .array(z.object({ src: image(), alt: bilingual }))
          .max(5)
          .default([]),
        featured: z.boolean().default(false), // internal: used by Home only
      })
      .refine(periodIsValid, periodError),
});

const teaching = defineCollection({
  // Every .yaml file in this folder is one entry; its file name is its ID.
  loader: glob({ base: "./src/content/teaching", pattern: "**/*.yaml" }),

  schema: z
    .object({
      title: bilingual,
      type: z.enum(teachingTypes), // decides the group on the page
      subjects: z.array(z.enum(subjectKeys)).min(1),
      synopsis: bilingual, // shown on the card
      description: bilingual, // shown when expanded
      ...periodFields,
      // Optional table shown in the expanded view.
      topics: z
        .array(z.object({ unit: bilingual, topics: bilingual }))
        .default([]),
    })
    .refine(periodIsValid, periodError),
});

export const collections = { projects, teaching };