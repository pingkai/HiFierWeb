import {
  FeatureCardsRow,
  FeatureSection,
  TextContentComponent,
  TextTitleComponent,
} from './Components';
import styles from './HomePageFeatureSections.module.css';
import { translate } from '@docusaurus/Translate';

const AudoQualityFeature = () => {
  const Pic = () => {
    return (
      <img
        src={'/img/usb-dac.png'}
        style={{
          maxWidth: '100%',
          height: 'auto',
          display: 'block',
        }}
      />
    );
  };
  const Pic1 = () => {
    return <div style={{ width: '150px', height: '200px', backgroundColor: 'grey' }} />;
  };
  return (
    <FeatureSection background>
      <TextTitleComponent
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
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <FeatureCardsRow
            second={<Pic />}
            first={
              <TextContentComponent
                title={translate({
                  id: 'home.features.usbaudio.title',
                  message: 'Native DSD & USB Direct Output',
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
                    "iOS (DoP): Outputs native DSD streams to external USB DACs via DoP (DSD over PCM) encapsulation.\nAndroid (USB Exclusive): Communicates directly with your USB DAC to bypass Android's resampling, audio mixing, and software volume control—delivering bit-perfect PCM and DSD.",
                })}
              />
            }
          />
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <FeatureCardsRow
              second={<Pic1 />}
              first={
                <TextContentComponent
                  title={translate({
                    id: 'home.features.musicboost.title',
                    message: 'Music Boost',
                  })}
                  content={translate({
                    id: 'home.features.usbaudio.list',
                    message: 'xxxxxx\nxxxxxx\nxxxxxx',
                  })}
                />
              }
            />
            <FeatureCardsRow
              second={<Pic1 />}
              first={
                <TextContentComponent
                  title={translate({
                    id: 'home.features.autoeq.title',
                    message: 'AutoEq',
                  })}
                  content={translate({
                    id: 'home.features.autoeq.list',
                    message: 'xxxxxx\nxxxxxx\nxxxxxx',
                  })}
                />
              }
            />
          </div>
        </div>
      </div>
    </FeatureSection>
  );
};

export default AudoQualityFeature;
