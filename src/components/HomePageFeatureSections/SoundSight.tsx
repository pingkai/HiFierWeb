import clsx from 'clsx';
import { FeatureSection, TextTitleComponent } from './Components';
import { translate } from '@docusaurus/Translate';
import styles from './HomePageFeatureSections.module.css';
import { useCallback, useState } from 'react';
import IPhoneMockupImage from './IPhoneMockupImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

interface RawImageProps {
  height: string;
  image: string;
}

const RawImage = ({ height, image }: RawImageProps) => {
  return (
    <div
      style={{
        height,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
      }}
    >
      <img
        src={image}
        style={{
          display: 'block',
          height: '100%',
          width: 'auto',
          maxWidth: 'none',
          clipPath: 'inset(0 5% 0 0)',
        }}
      />
    </div>
  );
};

interface CellProps {
  image: string;
  rawImag?: boolean;
  title: string;
  subtitle: string;
  flex?: number;
  targetHeight?: number;
  onHeightChange?: (height: number) => void;
}

const Cell = ({
  image,
  title,
  subtitle,
  rawImag = false,
  flex = 1,
  targetHeight,
  onHeightChange,
}: CellProps) => {
  return (
    <div
      style={{
        flex,
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '2rem',
      }}
    >
      {rawImag ? (
        <RawImage image={useBaseUrl(image)} height={targetHeight ? `${targetHeight}px` : 'auto'} />
      ) : (
        <IPhoneMockupImage image={useBaseUrl(image)} onHeightChange={onHeightChange} />
      )}
      <TextTitleComponent title={title} subtitle={subtitle} />
    </div>
  );
};

const SoundSight = () => {
  const [mockupHeight, setMockupHeight] = useState<number | undefined>(undefined);
  const handleHeightChange = useCallback((height: number) => {
    setMockupHeight((prev) => {
      if (prev === undefined) {
        return height;
      }
      return Math.abs(prev - height) < 0.5 ? prev : height;
    });
  }, []);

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
      image: 'https://files.seeusercontent.com/2026/12/20/0Lbr/output.webp',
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
      image: '/img/Theme.png',
      title: translate({
        id: 'home.features.sight.title.3',
        message: 'Custom Themes',
      }),
      subtitle: translate({
        id: 'home.features.sight.subtitle.3',
        message:
          'Vibrant color themes and album artwork backgrounds for an immersive music experience.',
      }),
      rawImag: true,
    },
  ];
  const firstMockupIndex = cells.findIndex((cell) => !cell.rawImag);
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
          h={1}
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
        {cells.map((cell, index) => (
          <Cell
            key={cell.title}
            {...cell}
            targetHeight={cell.rawImag ? mockupHeight : undefined}
            onHeightChange={index === firstMockupIndex ? handleHeightChange : undefined}
          />
        ))}
      </div>
    </FeatureSection>
  );
};

export default SoundSight;
