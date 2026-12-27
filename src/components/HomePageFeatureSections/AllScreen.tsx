import { FeatureSection, TextContentComponent } from './Components';
import { translate } from '@docusaurus/Translate';
import styles from './HomePageFeatureSections.module.css';
import useBaseUrl from '@docusaurus/useBaseUrl';
const AllScreen = () => {
  return (
    <FeatureSection background={false}>
      <div className={styles.featureCardRow} style={{ boxShadow: 'unset' }}>
        <div style={{ flex: 2, justifyContent: 'center', alignItems: 'center' }}>
          <img
            src={useBaseUrl('/img/allScreens.png')}
            style={{
              width: '100%',
              maxWidth: '738px',
              height: 'auto',
              display: 'block',
            }}
          />
        </div>
        <div style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <TextContentComponent
            h={1}
            title={translate({
              id: 'home.features.multiplatform.title',
              message: 'Every Screen & Scene.\nOne Experience.',
            })}
            content={translate({
              id: 'home.features.multiplatform.list',
              message:
                'iOS & Android\nMobile, Tablet, Mac, CarPlay & Android Head Units\nMusic & Video',
            })}
          />
        </div>
      </div>
    </FeatureSection>
  );
};

export default AllScreen;
