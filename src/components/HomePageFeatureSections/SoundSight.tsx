import clsx from 'clsx';
import { FeatureSection, TextTitleComponent } from './Components';
import { translate } from '@docusaurus/Translate';
import styles from './HomePageFeatureSections.module.css';
import { useEffect, useRef, useState } from 'react';

interface CellProps {
  image: string;
  rawImag?: boolean;
  title: string;
  subtitle: string;
  flex?: number;
}

const Cell = ({ image, title, subtitle, rawImag = false, flex = 1 }: CellProps) => {
  if (rawImag) {
    return (
      <div
        style={{
          flex,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <img
          src={image}
          style={{
            display: 'block',
            width: '100%',
            flex: 1,
            minHeight: 0,
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'left center',
            clipPath: 'inset(0 5% 0 0)', // 裁掉原图右侧错位边，按实际像素/百分比微调
          }}
        />
        <TextTitleComponent title={title} subtitle={subtitle} />
      </div>
    );
  }

  return (
    <div
      style={{
        flex,
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          boxSizing: 'border-box',
          padding: '2.5%',
          borderRadius: '15% / 7%',
          backgroundColor: '#353032',
          boxShadow: '0 10px 50px 0 rgba(0, 0, 0, 0.25), inset 0 1px 0 0 rgba(255, 255, 255, 0.25)',
          overflow: 'hidden',
        }}
      >
        <img
          src={image}
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'block',
            width: '100%',
            height: 'auto',
            borderRadius: '12.5% / 5.8%',
          }}
        />
        {/* 壳体上的 Radial Gradient 叠加层（对齐截图里的 #000000 径向渐变思路） */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            pointerEvents: 'none',
            borderRadius: 'inherit',
            background:
              'radial-gradient(circle at 22% 18%, rgba(0, 0, 0, 0.01) 0%, rgba(0, 0, 0, 0.55) 100%)',
            mixBlendMode: 'multiply',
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
      flex: 1.185,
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
