import { PropsWithChildren, ReactNode } from 'react';
import styles from './HomePageFeatureSections.module.css';
import { translate } from '@docusaurus/Translate';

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
  picFirst?: boolean;
  pic?: ReactNode;
  content?: ReactNode;
};
export const FeatureCardsRow = ({ picFirst, pic, content }: FeatureCardRowProps) => {
  return (
    <div
      className={styles.featureCardRow}
      style={{
        flexDirection: picFirst ? 'row' : 'row-reverse',
      }}
    >
      <div style={{ flex: 1 }}>{pic}</div>
      <div style={{ flex: 1 }}>{content}</div>
    </div>
  );
};
export const FeatureCardsBlock = ({ picFirst, pic, content }: FeatureCardRowProps) => {
  return (
    <div
      className={styles.featureCardRow}
      style={{
        flexDirection: picFirst ? 'column' : 'column-reverse',
      }}
    >
      {pic}
      {content}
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
