import Translate, { translate } from '@docusaurus/Translate';
import styles from './index.module.css';
import clsx from 'clsx';
import { DowloadButtonProps, downloadButtons, features, sourceIncon } from './data';
import useBaseUrl from '@docusaurus/useBaseUrl';

const HeaderTitle = () => {
  return (
    <div>
      <div
        style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: '1em' }}
      >
        {/* <h1 className="hero__title">{'HiFier '}</h1> */}
        {/* <h1 className="hero__title">
          <Translate id="homepage.hero.tagline">HiFi Music Player</Translate>
        </h1> */}
      </div>

      <div
        style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: '1em' }}
      >
        <h2 className="hero__title">
          <Translate id="homepage.hero.subtitle">
            Present the best sound. Deliver the best experience.
          </Translate>
        </h2>
      </div>
    </div>
  );
};

const DowloadButton = ({ link, img, title }: DowloadButtonProps) => {
  const resolvedSrc = useBaseUrl(img);
  return (
    <div className={styles.buttonContainer}>
      <a href={link} target="_blank" rel="noopener noreferrer">
        <div className={styles.buttons}>
          <img src={resolvedSrc} className={styles.buttonImgs} />
          <p>{title}</p>
        </div>
      </a>
    </div>
  );
};
const SourceIcon = ({ img, alt }: { img: string; alt: string }) => {
  const resolvedSrc = useBaseUrl(img);
  return (
    <div className={styles.sourceIconContainer}>
      <img src={resolvedSrc} className={styles.sourceIcon} alt={alt} />
    </div>
  );
};
const Feature = ({ name }: { name: string }) => {
  return (
    <div className={styles.feature}>
      <p>{name}</p>
    </div>
  );
};

export default function HomepageHeader(): React.JSX.Element {
  return (
    <header className={styles.heroBanner}>
      <div style={{ maxWidth: '600px' }}>
        <HeaderTitle />
        <div
          className={clsx(styles.buttonsRow, styles.downloadButtonsContainer)}
          style={{ flexWrap: 'nowrap' }}
        >
          {downloadButtons.map((button: DowloadButtonProps) => (
            <DowloadButton key={button.link} {...button} />
          ))}
        </div>
        <div className={styles.buttonsRow} style={{ marginTop: '3rem' }}>
          {sourceIncon.map((source) => (
            <SourceIcon key={source.img} img={source.img} alt={source.alt} />
          ))}
        </div>
        <div className={styles.buttonsRow} style={{ marginTop: '3rem' }}>
          {features.map((source) => (
            <Feature key={source} name={source} />
          ))}
        </div>
      </div>
    </header>
  );
}
