import { FeatureSection, TextContentComponent } from './Components';
import { translate } from '@docusaurus/Translate';
import styles from './HomePageFeatureSections.module.css';
const AllScreen = () => {
  return (
    <FeatureSection background={false}>
      <div className={styles.featureCardRow} style={{ boxShadow: 'unset' }}>
        <div style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <img
            src={'/img/allScreens.png'}
            style={{
              maxWidth: '100%',
              height: 'auto',
              display: 'block',
            }}
          />
        </div>
        <div style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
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

export default AllScreen;
