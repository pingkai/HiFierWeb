import Translate, { translate } from '@docusaurus/Translate';
import styles from './index.module.css';
import clsx from 'clsx';
import { DowloadButtonProps, downloadButtons, features, sourceIncon } from './data';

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
        <h1 className="hero__title">
          <Translate id="homepage.hero.subtitle">
            Present best sound. Deliver best experience.
          </Translate>
        </h1>
      </div>
    </div>
  );
};

const DowloadButton = ({ link, img, title }: DowloadButtonProps) => {
  return (
    <div className={styles.buttonContainer}>
      <a href={link} target="_blank" rel="noopener noreferrer">
        <div className={styles.buttons}>
          <img src={img} className={styles.buttonImgs} />
          <p>{title}</p>
        </div>
      </a>
    </div>
  );
};
const SourceIcon = ({ img }: { img: string }) => {
  return (
    <div className={styles.sourceIconContainer}>
      <img src={img} className={styles.sourceIcon} />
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
            <SourceIcon key={source} img={source} />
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
