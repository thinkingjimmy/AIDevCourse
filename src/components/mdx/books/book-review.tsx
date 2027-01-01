import { Children, cloneElement, isValidElement, type ComponentProps, type ReactNode } from 'react';
import styles from './book-review.module.css';

export function BookReview({ children }: { children: ReactNode }) {
  // Keep the Markdown heading and text intact for the outline, search and note anchors.
  const [cover, heading, edition, ...review] = Children.toArray(children).filter(isValidElement<{ children?: ReactNode }>);
  const image = cover.type === 'p' ? cover.props.children : cover;
  return <section data-component="book-review" className={`not-prose ${styles.book}`}>
    <div className={styles.layout}>
      <div className={styles.cover}>
        {isValidElement<ComponentProps<'img'>>(image)
          ? cloneElement(image, { sizes: '(max-width: 600px) 112px, 176px' }) : image}
      </div>
      {heading}
      {edition}
      <div className={styles.review}>{review}</div>
    </div>
  </section>;
}
