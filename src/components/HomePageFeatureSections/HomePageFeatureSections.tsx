import styles from './HomePageFeatureSections.module.css';
import SoundSight from './SoundSight';
import AllScreen from './AllScreen';
import AudoQualityFeature from './AudoQuality';
import DLNAFeature from './DLNAFeature';

export const HomepageFeatures = () => {
  return (
    <div className={styles.featuresContainer}>
      <AllScreen />
      <AudoQualityFeature />
      <SoundSight />
      <DLNAFeature />
    </div>
  );
};
