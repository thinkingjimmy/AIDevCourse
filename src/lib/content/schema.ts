import { z } from 'zod';
import { locales } from '../i18n/config';
const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const text = z.string().trim().min(1);
const common = {
  courseId: id, title: text, description: text,
};
export const courseSchema = z.object({
  ...common, sourceLocale: z.enum(locales),
  level: z.enum(['beginner', 'intermediate', 'advanced']),
  section: z.literal('introduction').optional(),
  updating: z.boolean().optional(),
  goals: z.array(text).min(1), audience: text, prerequisites: z.array(text).min(1),
}).strict().transform((data) => ({ ...data, kind: 'course' as const }));
export const lessonSchema = z.object({
  ...common, lessonId: id,
  hidden: z.boolean().optional(),
}).strict().transform((data) => ({ ...data, kind: 'lesson' as const }));
export const pageSchema = z.object({
  pageId: id, sourceLocale: z.enum(locales), title: text, description: text,
}).strict().transform((data) => ({ ...data, kind: 'page' as const }));
export const documentSchema = z.union([courseSchema, lessonSchema, pageSchema]);
export const metaSchema = z.object({
  title: text, pages: z.array(z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)),
  hidden: z.boolean().optional(),
}).strict();
export type DocumentData = z.infer<typeof documentSchema>;
