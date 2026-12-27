import { FeatureCardRow, FeatureSection, TextContentComponent } from './Components';
import styles from './HomePageFeatureSections.module.css';
import { translate } from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';

const DLNAFeature = () => {
  return (
    <FeatureSection background={true}>
      <FeatureCardRow
        first={
          <TextContentComponent
            h={1}
            title={translate({
              id: 'home.features.dlna.title',
              message: 'Two-Way DLNA Casting',
            })}
            content={translate({
              id: 'home.features.dlna.list',
              message:
                'Works as both controller and renderer for two-way casting. \nDevice volume control.\nCast any files in HiFier.\n Playlist casting.\nSupports audio and video.\nSupports casting SACD ISO and NRG CDDA formats.',
            })}
          />
        }
        second={
          <img
            src={useBaseUrl('/img/dlna.webp')}
            style={{
              maxWidth: '100%',
              height: 'auto',
              display: 'block',
              borderRadius: '16px',
            }}
          />
        }
        withFormat={false}
      />
    </FeatureSection>
  );
};

export default DLNAFeature;
