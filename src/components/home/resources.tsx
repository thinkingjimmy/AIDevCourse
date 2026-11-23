import { cache } from 'react';
import { getLocale, getTranslations } from 'next-intl/server';
import { parseResourceDiskIds } from '@/lib/content/resource-disks';
import { getCourses } from '@/lib/content/source';
import type { Locale } from '@/lib/i18n/config';
import { blogCourseId } from '@/lib/site-config';
import { vocabularyCollections } from '@/lib/vocabulary/collections';
import { getDictionaryBooks } from '@/lib/vocabulary/books';
import { DiskLink, type GalleryItem } from './disk';

export const getCourseDisks = cache(async (locale: Locale) => {
  const [home, course, ui] = await Promise.all([
    getTranslations({ locale, namespace: 'Home' }),
    getTranslations({ locale, namespace: 'Course' }),
    getTranslations({ locale, namespace: 'Ui' }),
  ]);
  const courses: GalleryItem[] = [];
  let blogDisk: GalleryItem | undefined;
  for (const { id, slug, title, description, url, level, section, updating, lessons } of getCourses(locale)) {
    const item = { id, slug, title, description, url };
    if (id === blogCourseId) {
      blogDisk = { ...item, kind: 'resource', group: 'resources', dots: 0, labels: { level: '' } };
      continue;
    }
    const introduction = section === 'introduction';
    const stamp = updating ? course('updatingStamp') : undefined;
    courses.push({ ...item, kind: 'course', group: introduction ? 'introduction' : level,
      dots: introduction ? 0 : { beginner: 1, intermediate: 2, advanced: 3 }[level],
      labels: { level: introduction ? home('gettingStarted') : ui(level),
        status: lessons.length ? ui('lessonCount', { count: lessons.length }) : stamp ? undefined : course('updating'),
        stamp } });
  }
  return { courses, blogDisk };
});

export async function ResourceDisks({ items }: { items?: string }) {
  const locale = await getLocale() as Locale;
  const [vocabulary, books, { courses, blogDisk }] = await Promise.all([
    getTranslations({ locale, namespace: 'Vocabulary' }),
    getDictionaryBooks(locale),
    getCourseDisks(locale),
  ]);
  const dictionaries: GalleryItem[] = books.map(({ kind, title, description, url }) => {
    const id = vocabularyCollections[kind].resourceId;
    return { id, slug: id, title, description, url, kind: 'dictionary', group: 'dictionaries', dots: 0, labels: { level: vocabulary('tool') } };
  });
  const catalog = [...courses, ...dictionaries, ...(blogDisk ? [blogDisk] : [])];
  const selected = items === undefined ? dictionaries
    : parseResourceDiskIds(items).flatMap(id => catalog.find(item => item.id === id) ?? []);
  if (!selected.length) return null;
  return <ul data-component="resource-disks" role="list" aria-label={vocabulary('resources')}
    className="resource-disks not-prose my-8 flex list-none flex-wrap p-0">
    {selected.map(item => <li key={item.id} className="m-0 p-0"><DiskLink item={item} /></li>)}
  </ul>;
}
