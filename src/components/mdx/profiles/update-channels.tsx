import { Children, cloneElement, isValidElement, type ComponentProps, type ReactNode, useId } from 'react';
import { GlobeIcon } from '@phosphor-icons/react/dist/ssr/Globe';
import { AuthorBrandIcon, AuthorButton } from '@/components/author/author-actions';
import { WechatQrLink } from '@/components/author/wechat-qr';
import { author } from '@/lib/site-config';
import { WechatPopover } from './wechat-popover';
import styles from './update-channels.module.css';

const brands = new Map([
  [author.xUrl, 'x'],
  [author.xiaohongshuUrl, 'xiaohongshu'],
  [author.bilibiliUrl, 'bilibili'],
] as const);

function readChannel(children: ReactNode) {
  const content = Children.toArray(children).filter(child => typeof child !== 'string' || child.trim());
  const [link, ...details] = isValidElement<ComponentProps<'p'>>(content[0]) && content[0].type === 'p'
    ? Children.toArray(content[0].props.children) : content;
  if (!isValidElement<ComponentProps<'a'>>(link)) return [];
  return [{ link, label: link.props.children, brand: brands.get(link.props.href ?? ''), details }];
}

export function UpdateChannels({ children }: { children: ReactNode }) {
  const id = useId();
  const intro = Children.toArray(children).filter(isValidElement<{ children?: ReactNode }>);
  const list = intro.pop();
  const channels = Children.toArray(list?.props.children).filter(isValidElement<ComponentProps<'li'>>)
    .flatMap(item => readChannel(item.props.children));
  const wechat = channels.pop();
  if (wechat?.link.type !== WechatQrLink || typeof wechat.label !== 'string') return children;
  const website = channels.at(-1)?.link.props.href === author.websiteUrl ? channels.pop() : undefined;
  const textButton = 'min-w-0 px-1.5 text-caption has-[>svg]:px-1.5 @[20rem]/updates:text-sm';

  return <div data-component="update-channels" className="@container/updates">
    <div className="mb-4 [&>p]:m-0 [&>p:first-child]:text-balance [&>p+p]:mt-3 [&>p+p]:text-pretty">{intro}</div>
    <div className={`not-prose ${styles.actions}`}>
      <div data-slot="author-actions" className="flex flex-wrap gap-2.5">
        {channels.map(({ link, label, brand, details }, index) =>
          <AuthorButton key={link.props.href} className="min-w-14 flex-1 text-sm">
            {cloneElement(link, { 'aria-describedby': details.length ? `${id}-detail-${index}` : undefined },
              brand ? <><AuthorBrandIcon brand={brand} /><span className="sr-only">{label}</span></> : label)}
          </AuthorButton>)}
      </div>
      {website && <AuthorButton className={textButton}>
        {cloneElement(website.link, {}, <><GlobeIcon aria-hidden size={16} />{website.label}{website.details}</>)}
      </AuthorButton>}
      <WechatPopover label={wechat.label} className={textButton} />
    </div>
    {channels.map(({ link, label, details }, index) => details.length > 0 &&
      <p key={link.props.href} className="not-prose m-0 pt-3 text-sm leading-copy text-balance text-reading">
        <span className="font-medium text-brand">{label}</span><span id={`${id}-detail-${index}`}>{details}</span>
      </p>)}
  </div>;
}
