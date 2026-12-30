import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: 'src/content/projects' }),
  schema: z.object({
    order: z.number(),
    // Shown on the site only when relevant to the target role (ADR-0017 rule 16).
    featured: z.boolean().default(true),
    imageUrl: z.string(),
    role: z.enum(['Frontend', 'Backend', 'Fullstack']),
    title: z.string(),
    description: z.string(),
    technologies: z.array(
      z.enum([
        'Angular',
        'Express.js',
        'NgRx',
        'Tailwind',
        'Sequelize',
        'React',
        'Material UI',
        'Next.js',
        'Vue.js',
        'Astro',
        'Prisma',
        'Tauri',
      ]),
    ),
  }),
});

export const experiences = defineCollection({
  loader: glob({ pattern: '**/*.json', base: 'src/content/experiences' }),
  schema: z.object({
    order: z.number(),
    date: z.string(),
    title: z.string(),
    company: z.string(),
    location: z.string(),
    description: z.string(),
    subtitle: z.string().optional(),
    technologies: z.array(z.string()).optional(),
    // On the site, show only the lead sentence and point to the case studies; the CV keeps all bullets.
    condensed: z.boolean().default(false),
  }),
});

export const profile = defineCollection({
  loader: glob({ pattern: '**/*.json', base: 'src/content/profile' }),
  schema: z.object({
    name: z.string(),
    title: z.string(),
    location: z.string(),
    email: z.string(),
    website: z.string(),
    phone: z.string(),
    summary: z.string(),
    // Work stages shown as the header strip; icon is a Font Awesome class.
    stages: z.array(z.object({ label: z.string(), icon: z.string() })).optional(),
  }),
});

export const education = defineCollection({
  loader: glob({ pattern: '**/*.json', base: 'src/content/education' }),
  schema: z.object({
    order: z.number(),
    institution: z.string(),
    location: z.string(),
    degrees: z.array(
      z.object({
        title: z.string(),
        period: z.string(),
      }),
    ),
  }),
});

export const skills = defineCollection({
  loader: glob({ pattern: '**/*.json', base: 'src/content/skills' }),
  schema: z.object({
    order: z.number(),
    category: z.string(),
    items: z.array(z.string()),
    // Featured groups appear on the site, CV and GitHub profile (ADR-0017 rule 18);
    // unfeatured groups stay as the master record.
    featured: z.boolean().default(true),
  }),
});

export const languages = defineCollection({
  loader: glob({ pattern: '**/*.json', base: 'src/content/languages' }),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    level: z.string(),
    certifications: z
      .array(
        z.object({
          label: z.string(),
          credential: z.string().optional(),
          // Master record (ADR-0017 rule 15): hidden entries stay on file but are not shown.
          featured: z.boolean().default(true),
          note: z.string().optional(),
        }),
      )
      .optional(),
  }),
});

// Project case studies (MIT CAPD / NN/g structure): problem, data, architecture, quality, results.
export const cases = defineCollection({
  loader: glob({ pattern: '**/*.json', base: 'src/content/cases' }),
  schema: z.object({
    order: z.number(),
    featured: z.boolean().default(true),
    title: z.string(),
    context: z.string(),
    period: z.string(),
    summary: z.string(),
    problem: z.string(),
    data: z.string(),
    architecture: z.array(
      z.object({ step: z.string(), detail: z.string(), icon: z.string().optional() }),
    ),
    quality: z.string(),
    results: z.array(z.string()),
    ongoing: z.array(z.string()).default([]),
    // Architecture decisions with their reason, and known limits (MIT CAPD, NN/g).
    decisions: z.array(z.object({ choice: z.string(), why: z.string() })).default([]),
    limitations: z.array(z.string()).default([]),
    security: z.string().optional(),
    stack: z.array(z.string()),
  }),
});

export const collections = {
  projects,
  experiences,
  profile,
  education,
  skills,
  languages,
  cases,
};
