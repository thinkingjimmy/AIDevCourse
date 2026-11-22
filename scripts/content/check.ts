import { localePath } from '../../src/lib/i18n/routing';
import { readCatalog } from '../../src/lib/content/manifest';
import { locales } from '../../src/lib/i18n/config';
import { contentMode, redirects } from '../../config/content/content-mode.mjs';
import { validateRedirects } from '../../src/lib/redirects';
import { validateVocabularyLessons } from '../../src/lib/vocabulary/lessons';
const catalog = readCatalog();
// The mapping points at published courses, which the independent fixture catalog does not contain.
if (contentMode.content === 'content') validateVocabularyLessons(catalog);
validateRedirects(redirects, new Set(['/unavailable', ...catalog.documents.map((doc) => doc.url), ...locales.flatMap((locale) => [localePath(locale), localePath(locale, '/about'), localePath(locale, '/unavailable')])]));
for (const locale of locales) {
  const courses = catalog.courses.filter((course) => course.locale === locale);
  console.log(`${locale}: ${courses.length} courses, ${courses.reduce((count, course) => count + course.lessons.length, 0)} published lessons`);
}
console.log(`Content validation passed (${catalog.version}).`);
