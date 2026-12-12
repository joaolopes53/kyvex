import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: file('src/content/projects.json'),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    summary: z.string(),
    url: z.string().url(),
    image: z.string().startsWith('/'),
    order: z.number().int(),
    did: z.string().optional(),
    stack: z.string().optional(),
    result: z.string().optional(),
  }),
});

const testimonials = defineCollection({
  loader: file('src/content/testimonials.json'),
  schema: z.object({
    quote: z.string(),
    author: z.string(),
    role: z.string(),
  }),
});

const experience = defineCollection({
  loader: file('src/content/experience.json'),
  schema: z.object({
    period: z.string(),
    company: z.string(),
    role: z.string(),
    order: z.number().int(),
  }),
});

const team = defineCollection({
  loader: file('src/content/team.json'),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    bio: z.string(),
    star: z.enum(['blue', 'violet']),
    order: z.number().int(),
  }),
});

export const collections = { projects, testimonials, experience, team };
