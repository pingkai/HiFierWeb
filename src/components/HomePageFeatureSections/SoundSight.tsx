import clsx from 'clsx';
import { FeatureSection, TextTitleComponent } from './Components';
import { translate } from '@docusaurus/Translate';
import styles from './HomePageFeatureSections.module.css';

interface CellProps {
  image: string;
  title: string;
  subtitle: string;
}

const Cell = ({ image, title, subtitle }: CellProps) => {
  return (
    <div style={{ flex: 1, alignItems: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <img
          src={image}
          style={{
            maxWidth: '100%',
            height: 'auto',
            display: 'block',
          }}
        />
      </div>
      <TextTitleComponent title={title} subtitle={subtitle} />
    </div>
  );
};
const SoundSight = () => {
  const cells: CellProps[] = [
    {
      image: '/img/BorderlessArtwork.png',
      title: translate({
        id: 'home.features.sight.title.1',
        message: 'Borderless Artwork',
      }),
      subtitle: translate({
        id: 'home.features.sight.subtitle.1',
        message: 'Seamless art and audio—captivating at first glance.',
      }),
    },
    {
      image: '/img/AlivewiththeBeat.png',
      title: translate({
        id: 'home.features.sight.title.2',
        message: 'Alive with the Beat',
      }),
      subtitle: translate({
        id: 'home.features.sight.subtitle.2',
        message: 'Real-time audio visualization that lights up the background with every beat.',
      }),
    },
    {
      image: '/img/BorderlessArtwork.png',
      title: translate({
        id: 'home.features.sight.title.3',
        message: 'Custom Themes',
      }),
      subtitle: translate({
        id: 'home.features.sight.subtitle.3',
        message:
          'Vibrant color themes and album artwork backgrounds for an immersive music experience.',
      }),
    },
  ];
  return (
    <FeatureSection background={false}>
      <div
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <TextTitleComponent
          title={translate({
            id: 'home.features.sight.title',
            message: 'Sound Meets Sight',
          })}
          subtitle={translate({
            id: 'home.features.sight.subtitle',
            message:
              'From boundless artwork and live visuals to custom ambient themes, every track gets its own atmosphere.',
          })}
        />
      </div>
      <div className={clsx(styles.featureCardRow, styles.soundSightPicContainer)}>
        {cells.map((cell) => (
          <Cell {...cell} />
        ))}
      </div>
    </FeatureSection>
  );
};

export default SoundSight;
