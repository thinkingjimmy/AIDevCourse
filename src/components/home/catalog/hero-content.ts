import { getTranslations } from 'next-intl/server';
import { getCourses } from '@/lib/content/source';
import type { Locale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/routing';
import { blogCourseId } from '@/lib/site-config';
import type { GalleryHeroContent } from './gallery-hero';

// Keep Motion 101 reachable by direct link and from lesson resources.
export function isHomeCourse({ id }: { id: string }) {
  return id !== blogCourseId && id !== 'motion-101';
}

export async function getGalleryHeroContent(locale: Locale): Promise<GalleryHeroContent> {
  const [home, course, ui] = await Promise.all([
    getTranslations({ locale, namespace: 'Home' }),
    getTranslations({ locale, namespace: 'Course' }),
    getTranslations({ locale, namespace: 'Ui' }),
  ]);
  const courses = getCourses(locale).filter(isHomeCourse);
  const startingCourse = courses.find(item => item.section === 'introduction' && item.lessons.length)
    ?? courses.find(item => item.id === 'llm-101') ?? courses.find(item => item.lessons.length) ?? courses[0];
  const views = { courses: home('coursesView'), resources: home('resourcesView'), dictionaries: home('dictionaries') };
  const directions = (view: string) => ({ previous: home('previousView', { view }), next: home('nextView', { view }) });
  return {
    startUrl: startingCourse?.url ?? localePath(locale, '/about'),
    labels: {
      title: home('title'), home: ui('home'), start: courses.length ? home('start') : course('aboutSite'),
      switchView: home('switchView'), views,
      switchTo: { courses: directions(views.courses), resources: directions(views.resources), dictionaries: directions(views.dictionaries) },
    },
  };
}
