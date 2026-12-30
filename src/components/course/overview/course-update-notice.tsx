import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { AuthorAction, AuthorBrandIcon } from '@/components/author/author-actions';
import { macintoshArtwork } from '@/components/home/macintosh';
import { WechatPopover } from '@/components/mdx/profiles/wechat-popover';
import type { Locale } from '@/lib/i18n/config';
import { author } from '@/lib/site-config';

export async function CourseUpdateNotice({ locale, reference }: { locale: Locale; reference: boolean }) {
  const [t, labels] = await Promise.all([
    getTranslations({ locale, namespace: 'Course.updateNotice' }),
    getTranslations({ locale, namespace: 'Author' }),
  ]);
  const Heading = reference ? 'h3' : 'h2';
  return <section data-slot="course-update" className="course-update">
    <div className="mac-window-heading course-update-bar">
      <span><strong>{author.name}</strong>{t('author')}</span>
    </div>
    <div className="course-update-body">
      <Image src={macintoshArtwork} alt="" width={104} height={104} unoptimized />
      <div>
        <Heading className="m-0 mb-1 text-lg leading-snug font-semibold text-brand">{t('title')}</Heading>
        <p className="m-0 text-sm leading-copy text-pretty text-reading">{t('message')}</p>
      </div>
      <div className="course-update-actions" role="group" aria-label={labels('label')}>
        <WechatPopover label={t('wechat')} className="author-window-primary" />
        <AuthorAction href={author.xiaohongshuUrl} label={labels('followXiaohongshu')}>
          <AuthorBrandIcon brand="xiaohongshu" className="w-9" />
        </AuthorAction>
        <AuthorAction href={author.xUrl} label={labels('followX')}><AuthorBrandIcon brand="x" /></AuthorAction>
        <AuthorAction href={author.bilibiliUrl} label={labels('followBilibili')}>
          <AuthorBrandIcon brand="bilibili" />{t('bilibili')}
        </AuthorAction>
      </div>
    </div>
  </section>;
}
