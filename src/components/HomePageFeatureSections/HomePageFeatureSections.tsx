import styles from './HomePageFeatureSections.module.css';
import SoundSight from './SoundSight';
import AllScreen from './AllScreen';
import AudioQualityFeature from './AudioQuality';
import DLNAFeature from './DLNAFeature';
import PlayerCore from './PlayerCore';

export const HomepageFeatures = () => {
  return (
    <div className={styles.featuresContainer}>
      <AllScreen />
      <AudioQualityFeature />
      <SoundSight />
      <DLNAFeature />
      <PlayerCore />
    </div>
  );
};
