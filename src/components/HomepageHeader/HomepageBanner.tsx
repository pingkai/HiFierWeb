import Translate, { translate } from '@docusaurus/Translate';
import styles from './index.module.css';
import clsx from 'clsx';
import { DowloadButtonProps, downloadButtons, features, sourceIncon } from './data';

const HeaderTitle = () => {
  return (
    <div className="container">
      <h1
        className="hero__title"
        style={{
          color: '#313131',
          fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
          fontWeight: 900,
          lineHeight: 1.2,
        }}
      >
        HiFier
        <br />
        <Translate id="homepage.hero.tagline">Hi-Res Music Player</Translate>
      </h1>
      <p
        className="hero__subtitle"
        style={{
          color: '#313131',
          fontSize: 'clamp(1rem, 2vw, 1.5rem)',
          lineHeight: 1.5,
        }}
      >
        <Translate id="homepage.hero.subtitle">
          USB DAC exclusive & DoP output, native DSD / SACD ISO / CUE playback, and built-in AutoEq.
        </Translate>
      </p>
    </div>
  );
};

const DowloadButton = ({ link, img, title }: DowloadButtonProps) => {
  return (
    <div className={styles.buttonsContainer}>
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
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <HeaderTitle />
      <div className={styles.buttonsRow}>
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
    </header>
  );
}
