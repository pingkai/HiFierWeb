import React from 'react';
import Layout from '@theme/Layout';
import { translate } from '@docusaurus/Translate';
import HomepageHeader from '../components/HomepageHeader/HomepageBanner';
import { HomepageFeatures } from '../components/HomePageFeatureSections/HomePageFeatureSections';

export default function Home(): React.JSX.Element {
  return (
    <Layout
      title={translate({
        id: 'homepage.meta.title',
        message: 'HiFi Music Player',
      })}
      description={translate({
        id: 'homepage.meta.description',
        message:
          'HiFier official website: Cross-platform Hi-Fi music player with USB DAC exclusive mode, DoP, DSD, SACD ISO, CUE, AutoEq parametric EQ, and NAS/cloud streaming.',
      })}
    >
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
