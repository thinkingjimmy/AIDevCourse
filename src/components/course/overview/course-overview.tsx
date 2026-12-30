import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowRight';
import { groupModules, isUpdateOnlyCourse, type CourseManifest } from '@/lib/content/model';
import { HeroPrimaryAction } from '@/components/layout/page-primitives';
import { CourseDisk } from '../course-card';
import { CourseUpdateNotice } from './course-update-notice';

export async function CourseOverview({ course, reference = false }: { course: CourseManifest; reference?: boolean }) {
  const Root = reference ? 'section' : 'main';
  const Title = reference ? 'h2' : 'h1';
  const titleClass = reference ? 'm-0 mb-4 font-pixel text-title leading-heading font-normal text-brand' : undefined;
  const rootId = reference ? undefined : 'main-content';
  if (isUpdateOnlyCourse(course.id, course.updating)) {
    return <Root id={rootId} className="course-overview course-update-only" tabIndex={-1}>
      <Title className={titleClass ?? 'sr-only'}>{course.title}</Title>
      <CourseUpdateNotice locale={course.locale} reference={reference} />
    </Root>;
  }
  const t = await getTranslations({ locale: course.locale, namespace: 'Course' });
  const ui = await getTranslations({ locale: course.locale, namespace: 'Ui' });
  const home = await getTranslations({ locale: course.locale, namespace: 'Home' });
  const groups = groupModules(course.lessons);
  const first = course.lessons[0];
  const level = course.section === 'introduction' ? home('gettingStarted') : ui(course.level);
  const count = ui('lessonCount', { count: course.lessons.length });
  const stamp = course.updating ? t('updatingStamp') : undefined;
  const catalogId = reference ? `reading-${course.locale}-${course.slug}-catalog` : 'course-catalog';
  return <Root id={rootId} className="course-overview" tabIndex={-1}>
    <section data-slot="course-hero" className="course-overview-hero">
      <div>
        <p className="course-overview-meta"><span>{level}</span><span aria-hidden>·</span><span>{t('free')}</span><span aria-hidden>·</span><span>{count}</span>
          {stamp && <span className="sr-only">{stamp}</span>}
        </p>
        <Title className={titleClass}>{course.title}</Title>
        <p className="course-overview-description">{course.description}</p>
        {first && <HeroPrimaryAction href={first.url}>{t('startFirst')}</HeroPrimaryAction>}
      </div>
      <div className="course-disk-cover" aria-hidden="true">
        <CourseDisk course={{ ...course, lessonCount: course.lessons.length }}
          labels={{ level, status: first ? count : stamp ? undefined : t('updating'), stamp }} />
      </div>
    </section>
    <section className="course-directory" aria-labelledby={catalogId}>
      <h2 id={catalogId}>{t('catalog')}</h2>
      {groups.length ? <div className="course-directory-groups">
        {groups.map((group, index) => <section key={group.module} className="course-directory-group">
          {group.module && <h3><span>{String(index + 1).padStart(2, '0')}</span>{group.title}</h3>}
          <ol>{group.lessons.map(({ lesson, part }) => <li key={lesson.id}>
            <Link href={lesson.url}><span>{part}</span><span>{lesson.title}</span><ArrowRightIcon size={14} aria-hidden /></Link>
          </li>)}</ol>
        </section>)}
      </div> : <div data-slot="course-empty" className="border border-border bg-surface p-6">
        <h3 className="m-0 text-lg font-semibold">{t('updating')}</h3>
        <p className="m-0 mt-2 text-ui text-muted-foreground">{t('updatingBody')}</p>
      </div>}
    </section>
    {course.updating && first && <CourseUpdateNotice locale={course.locale} reference={reference} />}
  </Root>;
}
