import { PropsWithChildren, ReactElement, ReactNode } from 'react';
import styles from './HomePageFeatureSections.module.css';
import { translate } from '@docusaurus/Translate';
import clsx from 'clsx';

type FeatureSectionProps = PropsWithChildren<{
  background: boolean;
}>;
export const FeatureSection = ({ background, children }: FeatureSectionProps) => {
  return (
    <section
      className={styles.sectionContainer}
      style={background ? { backgroundColor: 'var(--section-bg)' } : {}}
    >
      <div className={styles.sectionContentContainer}>{children}</div>
    </section>
  );
};
type FeatureCardRowProps = {
  first?: ReactNode;
  second?: ReactNode;
  withFormat?: boolean;
};
export const FeatureCardRow = ({ first, second, withFormat = true }: FeatureCardRowProps) => {
  return (
    <div
      className={clsx(styles.featureCardRow, withFormat ? styles.featureCardRowFormat : undefined)}
    >
      {first !== undefined && <div style={{ flex: 1 }}>{first}</div>}
      {second !== undefined && <div style={{ flex: 1 }}>{second}</div>}
    </div>
  );
};

interface FeatureCardsRowProps {
  first?: ReactElement<FeatureCardRowProps>;
  second?: ReactElement<FeatureCardRowProps>;
}

export const FeatureCardsRow = ({ first, second }: FeatureCardsRowProps) => {
  return (
    <div className={styles.featureCardsRow}>
      {first !== undefined && <div style={{ flex: 1, overflowWrap: 'anywhere' }}>{first}</div>}

      {second !== undefined && <div style={{ flex: 1, overflowWrap: 'anywhere' }}>{second}</div>}
    </div>
  );
};
/**
 *
 * @param title support \n to change line, @param content support \n to li
 * @returns
 */
export const TextContentComponent = ({
  title,
  content,
  subtitle,
  h = 3,
}: {
  title: string;
  subtitle?: string;
  content?: string;
  h?: 1 | 2 | 3 | 4 | 5 | 6;
}) => {
  const HeadingTag = `h${h}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <HeadingTag className={styles.titleMultiline}>{title}</HeadingTag>
      {subtitle !== undefined && <p>{subtitle}</p>}
      {content !== undefined && (
        <ul>
          {content.split('\n').map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}

      <a href="">{translate({ id: 'text.learnmore', message: 'Learn more' })}</a>
    </div>
  );
};

export const TextTitleComponent = ({
  title,
  subtitle,
  h = 2,
}: {
  title: string;
  subtitle: string;
  h?: 1 | 2 | 3 | 4 | 5 | 6;
}) => {
  const HeadingTag = `h${h}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          maxWidth: '640px',
        }}
      >
        <HeadingTag className={styles.titleMultiline} style={{ textAlign: 'center' }}>
          {title}
        </HeadingTag>
        <p style={{ textAlign: 'center' }}>{subtitle}</p>
      </div>
    </div>
  );
};
