import { defaultLocale, isLocale, type Locale } from './config';

export type HomeView = 'courses' | 'resources';
export type GalleryView = HomeView | 'dictionaries';
export const blogSlug = 'blog';
export const blogRoot = `/${blogSlug}`;
export const dictionaryRoot = '/dictionaries';
export const changelogSlug = 'changelog';
export const changelogRoot = `/${changelogSlug}`;

export function localePath(locale: Locale, path = '/') {
  return locale === defaultLocale ? path : `/${locale}${path === '/' ? '' : path}`;
}

export function courseRootPath(locale: Locale, course: string) {
  return localePath(locale, course === blogSlug ? blogRoot : `/courses/${course}`);
}

export function coursePath(locale: Locale, course: string, article = '') {
  if (course === blogSlug && !article) return homePath(locale, 'resources');
  const root = courseRootPath(locale, course);
  return article ? `${root}/${article}` : root;
}

export function homePath(locale: Locale, view: GalleryView, page = 1) {
  if (view === 'dictionaries') return localePath(locale, dictionaryRoot);
  const params = new URLSearchParams();
  if (view === 'resources') params.set('view', 'resources');
  if (page > 1) params.set('page', String(page));
  const query = params.toString();
  return `${localePath(locale)}${query ? `?${query}` : ''}`;
}

export function pathLocale(path: string): Locale {
  const prefix = path.split('/')[1];
  return isLocale(prefix) ? prefix : defaultLocale;
}

export function stripLocale(path: string) {
  return isLocale(path.split('/')[1]) ? path.replace(/^\/[^/]+/, '') || '/' : path;
}

export function canonicalPath(path: string) { return localePath(pathLocale(path), stripLocale(path)); }

export function isNegotiatedPath(path: string) { return path === '/'; }
