import {
  FeatureCardRow,
  FeatureCardsRow,
  FeatureSection,
  TextContentComponent,
  TextTitleComponent,
} from './Components';
import styles from './HomePageFeatureSections.module.css';
import { translate } from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';

const AudioQualityFeature = () => {
  const Title = () => {
    return (
      <TextTitleComponent
        h={1}
        title={translate({
          id: 'home.features.audioquality.title',
          message: 'Sound First. Bit-Perfect.',
        })}
        subtitle={translate({
          id: 'home.features.audioquality.subtitle',
          message:
            'Zero unnecessary processing—your audio plays untouched by default. We only convert when your hardware requires it.',
        })}
      />
    );
  };
  const UsbAudio = () => {
    return (
      <FeatureCardRow
        second={
          <img
            src={useBaseUrl('/img/usb-dac.png')}
            style={{
              maxWidth: '100%',
              height: 'auto',
              display: 'block',
            }}
          />
        }
        first={
          <TextContentComponent
            title={translate({
              id: 'home.features.usbaudio.title',
              message: 'USB Exclusive Mode & DoP',
            })}
            subtitle={translate({
              id: 'home.features.usbaudio.subtitle',
              message:
                'Direct hardware communication for true bit-perfect playback across mobile platforms.',
            })}
            // TODO: support strong
            content={translate({
              id: 'home.features.usbaudio.list',
              message:
                "iOS: Outputs Bit perfect PCM and DoP (DSD over PCM) to external USB DACs.\nAndroid (USB Exclusive): Communicates directly with your USB DAC to bypass Android's resampling, audio mixing, and software volume control—delivering bit-perfect PCM and DSD.\n Exclusive feature: USB exclusive mode works with videos.",
            })}
          />
        }
      />
    );
  };

  const AutoEq = () => {
    return (
      <FeatureCardRow
        second={
          <img
            src={useBaseUrl('/img/autoEq.png')}
            style={{
              maxWidth: '100%',
              height: 'auto',
              display: 'block',
              borderRadius: '16px',
            }}
          />
        }
        first={
          <TextContentComponent
            title={translate({
              id: 'home.features.autoeq.title',
              message: 'AutoEq',
            })}
            content={translate({
              id: 'home.features.autoeq.list',
              message:
                'Turn on the PEQ with one touch\nOnline service, updated anytime.\nIntegrates AutoEq & Squig.link, covering the latest headphone models..',
            })}
          />
        }
      />
    );
  };

  const MusicBoost = () => {
    return (
      <FeatureCardRow
        second={
          <img
            src={useBaseUrl('/img/music_boost.webp')}
            style={{
              maxWidth: '100%',
              height: 'auto',
              display: 'block',
              borderRadius: '16px',
            }}
          />
        }
        first={
          <TextContentComponent
            title={translate({
              id: 'home.features.musicboost.title',
              message: 'Music Boost',
            })}
            content={translate({
              id: 'home.features.musicboost.list',
              message:
                'Exclusive feature.\nExtends the dynamic range of the music.\nKeeps the style of the vocals.',
            })}
          />
        }
      />
    );
  };
  return (
    <FeatureSection background>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Title />
        <UsbAudio />
        <FeatureCardsRow first={<MusicBoost />} second={<AutoEq />} />
      </div>
    </FeatureSection>
  );
};

export default AudioQualityFeature;
