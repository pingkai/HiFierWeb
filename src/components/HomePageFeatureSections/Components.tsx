import { PropsWithChildren, ReactNode } from 'react';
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
export const FeatureCardsRow = ({ first, second, withFormat = true }: FeatureCardRowProps) => {
  return (
    <div
      className={clsx(styles.featureCardRow, withFormat ? styles.featureCardRowFormat : undefined)}
    >
      <div style={{ flex: 1 }}>{first}</div>
      <div style={{ flex: 1 }}>{second}</div>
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
}: {
  title: string;
  subtitle?: string;
  content?: string;
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <h3 className={styles.titleMultiline}>{title}</h3>
      {subtitle !== undefined && <p>{subtitle}</p>}
      {content !== undefined && (
        <ul>
          {content.split('\n').map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}

      <a href={''}>{translate({ id: 'text.learnmore', message: 'Learn more' })}</a>
    </div>
  );
};

export const TextTitleComponent = ({ title, subtitle }: { title: string; subtitle: string }) => {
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
        <h2 className={styles.titleMultiline} style={{ textAlign: 'center' }}>
          {title}
        </h2>
        <p style={{ textAlign: 'center' }}>{subtitle}</p>
      </div>
    </div>
  );
};
