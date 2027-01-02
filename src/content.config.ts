import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// ─── Existing: Blog ─────────────────────────────────────────────────────────
const blogSchema = z.object({
  title: z.string(),
  date: z.coerce.date().default(() => new Date()),
  description: z.string().default(''),
  image: z.string().optional(),
  tags: z.array(z.string()).optional(),
  draft: z.boolean().default(false),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx,mdoc}', base: './src/content/blog' }),
  schema: blogSchema,
});

// Turkish translations of blog posts. A translation uses the same file name as its original.
const blogTr = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx,mdoc}', base: './src/content/blog-tr' }),
  schema: blogSchema,
});

// ─── Publications (full list) ───────────────────────────────────────────────
const publications = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml}', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    journal: z.string(),
    year: z.number(),
    doi: z.string().optional(),
    note: z.string().optional(),
    noteTr: z.string().optional(),
    desc: z.string().optional(),
    descTr: z.string().optional(),
    isBook: z.boolean().default(false),
    authors: z.string().optional(),
    url: z.string().optional(),
    index: z.string().optional(),
    pubType: z.enum(['article', 'chapter', 'book']).default('article'),
    trackId: z
      .enum(['sofalizing', 'sharenting', 'phubbing', 'social-media-addiction', 'technology-in-education'])
      .optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    ref: z.string().optional(),
    detail: z.string().optional(),
    cvSection: z.enum(['none', 'digital', 'edtech', 'book']).default('none'),
  }),
});

// ─── Research Tracks ────────────────────────────────────────────────────────
const researchTracks = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml}', base: './src/content/research-tracks' }),
  schema: z.object({
    title: z.string(),
    titleTr: z.string().optional(),
    definition: z.string(),
    definitionTr: z.string().optional(),
    img: z.string(),
    pubLink: z.string().optional(),
    desc: z.string().optional(),
    descTr: z.string().optional(),
    order: z.number().default(0),
  }),
});

// ─── CV: Education ──────────────────────────────────────────────────────────
const education = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml}', base: './src/content/education' }),
  schema: z.object({
    degree: z.string(),
    degreeTr: z.string().optional(),
    institution: z.string().optional(),
    institutionTr: z.string().optional(),
    department: z.string().optional(),
    departmentTr: z.string().optional(),
    period: z.string().optional(),
    periodTr: z.string().optional(),
    thesis: z.string().optional(),
    thesisTr: z.string().optional(),
    logo: z.string().optional(),
    initials: z.string().optional(),
    order: z.number().default(0),
  }),
});

// ─── CV: Appointments ───────────────────────────────────────────────────────
const appointments = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml}', base: './src/content/appointments' }),
  schema: z.object({
    role: z.string(),
    roleTr: z.string().optional(),
    institution: z.string().optional(),
    institutionTr: z.string().optional(),
    period: z.string().optional(),
    periodTr: z.string().optional(),
    current: z.boolean().default(false),
    logo: z.string().optional(),
    initials: z.string().optional(),
    order: z.number().default(0),
  }),
});

// ─── CV: Admin Roles ────────────────────────────────────────────────────────
const adminRoles = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml}', base: './src/content/admin-roles' }),
  schema: z.object({
    role: z.string(),
    roleTr: z.string().optional(),
    institution: z.string().optional(),
    institutionTr: z.string().optional(),
    period: z.string().optional(),
    periodTr: z.string().optional(),
    order: z.number().default(0),
  }),
});

// ─── CV: Awards ─────────────────────────────────────────────────────────────
const awards = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml}', base: './src/content/awards' }),
  schema: z.object({
    title: z.string(),
    titleTr: z.string().optional(),
    issuer: z.string().optional(),
    issuerTr: z.string().optional(),
    year: z.string().optional(),
    yearTr: z.string().optional(),
    type: z.enum(['university', 'tubitak', 'fellowship']),
    desc: z.string().optional(),
    descTr: z.string().optional(),
    image: z.string().optional(),
    order: z.number().default(0),
  }),
});

// ─── CV: Teaching ───────────────────────────────────────────────────────────
const teaching = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml}', base: './src/content/teaching' }),
  schema: z.object({
    title: z.string(),
    titleTr: z.string().optional(),
    category: z.enum(['designed', 'taught']),
    level: z.string().optional(),
    levelTr: z.string().optional(),
    order: z.number().default(0),
  }),
});

// ─── CV: Research Projects ──────────────────────────────────────────────────
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    titleEn: z.string().optional(),
    funder: z.string().optional(),
    funderTr: z.string().optional(),
    role: z.string().optional(),
    roleTr: z.string().optional(),
    period: z.string().optional(),
    order: z.number().default(0),
  }),
});

// ─── CV: Editorial and reviewing service ────────────────────────────────────
const service = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml}', base: './src/content/service' }),
  schema: z.object({
    role: z.string(),
    roleTr: z.string().optional(),
    venue: z.string().optional(),
    venueTr: z.string().optional(),
    period: z.string().optional(),
    periodTr: z.string().optional(),
    desc: z.string().optional(),
    descTr: z.string().optional(),
    url: z.string().optional(),
    order: z.number().default(0),
  }),
});

// ─── Scales (measurement instruments) ───────────────────────────────────────
const scales = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml}', base: './src/content/scales' }),
  schema: z.object({
    name: z.string(),
    nameTr: z.string().optional(),
    desc: z.string().optional(),
    descTr: z.string().optional(),
    citation: z.string().optional(),
    doi: z.string().optional(),
    order: z.number().default(0),
  }),
});

// ─── Contact: Academic Profiles ─────────────────────────────────────────────
const academicProfiles = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml}', base: './src/content/academic-profiles' }),
  schema: z.object({
    label: z.string(),
    labelTr: z.string().optional(),
    href: z.string(),
    desc: z.string().optional(),
    descTr: z.string().optional(),
    icon: z.string().optional(),
    order: z.number().default(0),
  }),
});

// ─── Navigation Links ───────────────────────────────────────────────────────
const navLinks = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml}', base: './src/content/nav-links' }),
  schema: z.object({
    label: z.string(),
    labelTr: z.string().optional(),
    href: z.string(),
    order: z.number().default(0),
  }),
});

// ─── Site Settings (singleton — stored as one JSON file read by Keystatic) ──
const siteSettings = defineCollection({
  loader: async () => {
    const fs = await import('node:fs/promises');
    const path = await import('node:path');
    const url = await import('node:url');
    const base = path.resolve('src/content/site-settings/settings.json');
    try {
      const raw = await fs.readFile(base, 'utf-8');
      const data = JSON.parse(raw);
      return [{ id: 'settings', ...data }];
    } catch {
      return [];
    }
  },
  schema: z.object({
    name: z.string(),
    title: z.string(),
    bio: z.string(),
    heroImage: z.string().optional(),
    email: z.string().optional(),
    phone: z.string().optional(),
    address: z.string().optional(),
    officeLocation: z.string().optional(),
    institution: z.string().optional(),
    footerText: z.string().optional(),
    footerTagline: z.string().optional(),
    heroGreeting: z.string().optional(),
    heroSubtitle: z.string().optional(),
    welcomeMessage: z.string().optional(),
    cvHeroImage: z.string().optional(),
    contactHeroImage: z.string().optional(),
    publicationsHeroImage: z.string().optional(),
    hIndex: z.string().optional(),
    citations: z.string().optional(),
    publicationCount: z.string().optional(),
    publishesAs: z.string().optional(),
    metricsNote: z.string().optional(),
    titleTr: z.string().optional(),
    heroGreetingTr: z.string().optional(),
    heroSubtitleTr: z.string().optional(),
    welcomeMessageTr: z.string().optional(),
    footerTextTr: z.string().optional(),
    footerTaglineTr: z.string().optional(),
    metricsNoteTr: z.string().optional(),
  }),
});

// ─── Contact form submissions (written by /api/contact) ─────────────────────
const submissions = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml}', base: './src/content/submissions' }),
  schema: z.object({
    name: z.string(),
    email: z.string(),
    subject: z.string().optional(),
    message: z.string(),
    receivedAt: z.coerce.date(),
  }),
});

export const collections = {
  blog,
  blogTr,
  scales,
  publications,
  researchTracks,
  education,
  appointments,
  adminRoles,
  awards,
  teaching,
  projects,
  service,
  academicProfiles,
  navLinks,
  siteSettings,
  submissions,
};
