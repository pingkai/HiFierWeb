import { FeatureCardRow, FeatureSection, TextContentComponent } from './Components';
import styles from './HomePageFeatureSections.module.css';
import { translate } from '@docusaurus/Translate';

const DLNAFeature = () => {
  const Pic1 = () => {
    return <div style={{ width: '150px', height: '300px', backgroundColor: 'green', flex: 1 }} />;
  };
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
                'Works as both a sender and a receiver for two-way casting. \nSupports direct volume control.\nSupports DLNA casting for both audio and video.',
            })}
          />
        }
        second={<Pic1 />}
        withFormat={false}
      />
    </FeatureSection>
  );
};

export default DLNAFeature;
