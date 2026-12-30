import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { EmptyCourses } from '@/components/course/empty-courses';
import { getGalleryHeroContent, isHomeCourse } from '@/components/home/catalog/hero-content';
import { HomeGallery } from '@/components/home/home-gallery';
import { getCourseDisks } from '@/components/home/resources';
import { DictionaryShelf } from '@/components/vocabulary/dictionary-shelf';
import { getCourses } from '@/lib/content/source';
import { isLocale } from '@/lib/i18n/config';
import { blogCourseId } from '@/lib/site-config';
import { getDictionaryBooks } from '@/lib/vocabulary/books';

export default async function GalleryLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  // The gallery uses the current URL to render the correct deck for native links and reloads.
  await connection();
  setRequestLocale(lang);
  const [home, ui, { courses }, hero, books] = await Promise.all([
    getTranslations({ locale: lang, namespace: 'Home' }),
    getTranslations({ locale: lang, namespace: 'Ui' }),
    getCourseDisks(lang),
    getGalleryHeroContent(lang),
    getDictionaryBooks(lang),
  ]);
  const disks = courses.filter(isHomeCourse);
  const blogCourse = getCourses(lang).find(item => item.id === blogCourseId);
  const blog = blogCourse && {
    title: blogCourse.title,
    // Blog metadata lists articles in publication order.
    articles: [...blogCourse.lessons].reverse().map(({ id, title, description, url }) => ({ id, title, description, url })),
  };

  return <>
    <HomeGallery locale={lang} hero={hero} items={disks} blog={blog} dictionaries={<DictionaryShelf books={books} />}
      labels={{
        opening: { courses: home('openingCourse'), resources: home('openingResource') },
        previous: home('previousPage'), next: home('nextPage'), pagination: home('pagination'),
        macGroups: { beginner: ui('beginner'), intermediate: ui('intermediate') },
        emptyResources: home('emptyResources'),
      }}>{!disks.length && <EmptyCourses locale={lang} />}</HomeGallery>
    {children}
  </>;
}
