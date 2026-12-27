import {
  FeatureCardRow,
  FeatureCardsRow,
  FeatureSection,
  TextContentComponent,
  TextTitleComponent,
} from './Components';
import { translate } from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';

const PlayerCore = () => {
  const Title = () => {
    return (
      <TextTitleComponent
        h={1}
        title={translate({
          id: 'home.features.playercore.title',
          message: 'Productivity Player Engine',
        })}
        subtitle={translate({
          id: 'home.features.playercore.subtitle',
          message:
            'Full-featured • Cross-platform • 50M+ users • 10+ years of experience • Mobile Network enhanced',
        })}
      />
    );
  };
  const FullFeatured = () => {
    return (
      <FeatureCardRow
        // second={
        //   <img
        //     src={'/img/music_boost.webp'}
        //     style={{
        //       maxWidth: '100%',
        //       height: 'auto',
        //       display: 'block',
        //       borderRadius: '16px',
        //     }}
        //   />
        // }
        first={
          <TextContentComponent
            title={translate({
              id: 'home.features.playercore.fullfeatured.title',
              message: 'Full Featured',
            })}
            content={translate({
              id: 'home.features.fullfeatured.list',
              message:
                'All audio formats.\nCommon used video formats: HDR, Dolby Vision, subtitles.\nUsing by 50 M+ users.\nMantainers have 10+ years media player developing experience.\nWell designed architecture for extention easily.\n Cross-platform supports for iOS, macOS, Anroid, Windows and Linux.\n Imporved for mobile network playback.',
            })}
          />
        }
      />
    );
  };

  const Meta = () => {
    return (
      <FeatureCardRow
        second={
          <img
            src={useBaseUrl('/img/meta_parser.png')}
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
              id: 'home.features.playercore.meta.title',
              message: 'Powerful Metadata Parser',
            })}
            content={translate({
              id: 'home.features.playercore.meta.list',
              message:
                'CUE playlist.\nLRC files & Artwork images detection.\nM4B audiobook chapter support.\nOnline metadata matching.\nWord-by-word synced lyrics support.',
            })}
          />
        }
      />
    );
  };

  const Caching = () => {
    return (
      <FeatureCardRow
        second={
          <img
            src={useBaseUrl('/img/smart_cache.png')}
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
              id: 'home.features.playercore.caching.title',
              message: 'Smart Caching Playback',
            })}
            content={translate({
              id: 'home.features.playercore.caching.list',
              message:
                'Smart chunked caching. Plays while caching—no need to download full files.\nSupports standard HTTP Caching and be extended for the Samba Caching.\nOptimized caching logic for media files.',
            })}
          />
        }
      />
    );
  };
  const AudioEnhanced = () => {
    return (
      <FeatureCardRow
        second={
          <img
            src={useBaseUrl('/img/audioEnhenced.png')}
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
              id: 'home.features.playercore.audio.title',
              message: 'Enhanced for Audio Playback',
            })}
            content={translate({
              id: 'home.features.playercore.audio.list',
              message:
                'Bit-perfect output guaranteed when supported.\nSupports up to DSD1024 files.\nExtracts metadata and artwork from audio files.\nFull-featured audio filter pipeline, ready for all kinds of audio processors.\nOnline playback for SACD and NRG CDDA images.\nAudio Level Meter',
            })}
          />
        }
      />
    );
  };
  const EnhancedAndroid = () => {
    return (
      <FeatureCardRow
        // second={
        //   <img
        //     src={'/img/music_boost.webp'}
        //     style={{
        //       maxWidth: '100%',
        //       height: 'auto',
        //       display: 'block',
        //       borderRadius: '16px',
        //     }}
        //   />
        // }
        first={
          <TextContentComponent
            title={translate({
              id: 'home.features.playercore.android.title',
              message: 'Enhanced for Android',
            })}
            content={translate({
              id: 'home.features.playercore.android.list',
              message:
                'USB exclusive renderer.\nSeamlessly switch audio output devices on the fly.\nPlay all your local files without special permissions.\nBit-Perfect audio output while playing videos.',
            })}
          />
        }
      />
    );
  };

  const EnhancedIOS = () => {
    return (
      <FeatureCardRow
        // second={
        //   <img
        //     src={'/img/music_boost.webp'}
        //     style={{
        //       maxWidth: '100%',
        //       height: 'auto',
        //       display: 'block',
        //       borderRadius: '16px',
        //     }}
        //   />
        // }
        first={
          <TextContentComponent
            title={translate({
              id: 'home.features.playercore.ios.title',
              message: 'Enhanced for iOS',
            })}
            content={translate({
              id: 'home.features.playercore.ios.list',
              message:
                'CarPlay ready.\nMusic recognition.\nSeamlessly sync your data with iCloud.\nPlay all your local files without copying.\nFast file importing to HiFier.\nOutput DSD via DoP to your USB DACs.',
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
        <FeatureCardsRow first={<AudioEnhanced />} />
        <FeatureCardsRow first={<Meta />} second={<Caching />} />
        <FeatureCardsRow first={<EnhancedAndroid />} second={<EnhancedIOS />} />
      </div>
    </FeatureSection>
  );
};

export default PlayerCore;
