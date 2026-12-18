import {
  FeatureCardsRow,
  FeatureSection,
  TextContentComponent,
  TextTitleComponent,
} from './Components';
import styles from './HomePageFeatureSections.module.css';
import { translate } from '@docusaurus/Translate';

const HeroFeature = () => {
  return (
    <FeatureSection background={false}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        <div style={{ flex: 7, justifyContent: 'center' }}>
          <img
            src={'/img/allScreens.png'}
            style={{
              maxWidth: '100%',
              height: 'auto',
              display: 'block',
              minWidth: '200px',
            }}
          />
        </div>
        <div style={{ flex: 5, justifyContent: 'center' }}>
          <TextContentComponent
            title={translate({
              id: 'home.features.multiplatform.title',
              message: 'Every Screen & Scene.\nOne Experience.',
            })}
            content={translate({
              id: 'home.features.multiplatform.list',
              message: 'iOS & Android\nMobile & Tablet & Mac & In-Car\nMusic & Video',
            })}
          />
        </div>
      </div>
    </FeatureSection>
  );
};
const AudoQualityFeature = () => {
  const Pic = () => {
    return (
      <img
        src={'/img/usb-dac.png'}
        style={{
          maxWidth: '100%',
          height: 'auto',
          display: 'block',
          minWidth: '200px',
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
            pic={<Pic />}
            content={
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
              pic={<Pic1 />}
              content={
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
              pic={<Pic1 />}
              content={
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

const SoundSight = () => {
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
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
        <div style={{ flex: 1 }}>
          <img
            src={'/img/BorderlessArtwork.png'}
            style={{
              maxWidth: '100%',
              height: 'auto',
              display: 'block',
              minWidth: '200px',
            }}
          />
          <TextTitleComponent
            title={translate({
              id: 'home.features.sight.title.1',
              message: 'Borderless Artwork',
            })}
            subtitle={translate({
              id: 'home.features.sight.subtitle.1',
              message: 'Seamless art and audio—captivating at first glance.',
            })}
          />
        </div>

        <div style={{ flex: 1 }}>
          <img
            src={'/img/AlivewiththeBeat.png'}
            style={{
              maxWidth: '100%',
              height: 'auto',
              display: 'block',
              minWidth: '200px',
            }}
          />
          <TextTitleComponent
            title={translate({
              id: 'home.features.sight.title.2',
              message: 'Alive with the Beat',
            })}
            subtitle={translate({
              id: 'home.features.sight.subtitle.1',
              message:
                'Real-time audio visualization that lights up the background with every beat.',
            })}
          />
        </div>
        <div style={{ flex: 1 }}>
          <img
            src={'/img/AlivewiththeBeat.png'}
            style={{
              maxWidth: '100%',
              height: 'auto',
              display: 'block',
              minWidth: '200px',
            }}
          />
          <TextTitleComponent
            title={translate({
              id: 'home.features.sight.title.3',
              message: 'Custom Themes',
            })}
            subtitle={translate({
              id: 'home.features.sight.subtitle.3',
              message:
                'Vibrant color themes and album artwork backgrounds for an immersive music experience.',
            })}
          />
        </div>
      </div>
    </FeatureSection>
  );
};

const DLNAFeature = () => {
  const Pic1 = () => {
    return <div style={{ width: '150px', height: '300px', backgroundColor: 'grey', flex: 1 }} />;
  };
  return (
    <FeatureSection background={true}>
      <div style={{ display: 'flex', gap: '2rem' }}>
        <TextContentComponent
          title={translate({
            id: 'home.features.dlna.title',
            message: 'Two-Way DLNA Casting',
          })}
          content={translate({
            id: 'home.features.dlna.list',
            message:
              'Works as both a sender and a receiver for two-way casting. \nSupports direct volume control.\nSupports DLNA casting for both audio and video.',
          })}
        />
        <Pic1 />
      </div>
    </FeatureSection>
  );
};
export const HomepageFeatures = () => {
  return (
    <div className={styles.featuresContainer}>
      <HeroFeature />
      <AudoQualityFeature />
      <SoundSight />
      <DLNAFeature />
    </div>
  );
};
