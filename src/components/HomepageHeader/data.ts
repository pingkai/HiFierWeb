import { translate } from '@docusaurus/Translate';
export interface DowloadButtonProps {
  link: string;
  img: string;
  title: string;
}
export const sourceIncon = [
  '/img/cloudDrive/AliPanDrive.svg',
  '/img/cloudDrive/BaiduPan.svg',
  '/img/cloudDrive/BoxDrive.svg',
  '/img/cloudDrive/Dropbox.svg',
  '/img/cloudDrive/Google_Drive.svg',
  '/img/cloudDrive/guangyapan.svg',
  '/img/cloudDrive/OneDrive.svg',
  '/img/cloudDrive/Pan115.svg',
  '/img/cloudDrive/pCloud.svg',
  // '/img/cloudDrive/quark.svg',
  '/img/cloudDrive/Navidrome.svg',
  '/img/cloudDrive/Emby.svg',
  '/img/cloudDrive/feiniuMusic.svg',
  '/img/cloudDrive/Jellyfin.svg',
  '/img/cloudDrive/samba-server.svg',
  '/img/cloudDrive/WebDav.svg',
];
export const features = [
  translate({
    id: 'header.features.bitPerfect.name',
    message: 'Bit perfect',
  }),
  translate({
    id: 'header.features.dlna.name',
    message: 'DLNA',
  }),

  translate({
    id: 'header.features.dsd.name',
    message: 'DSD',
  }),
  translate({
    id: 'header.features.usbexclusive.name',
    message: 'USB Exclusive Mode',
  }),
  translate({
    id: 'header.features.autoEq.name',
    message: 'AutoEq',
  }),
  translate({
    id: 'header.features.musicboost.name',
    message: 'Music Boost',
  }),
  translate({
    id: 'header.features.carplay.name',
    message: 'CarPlay',
  }),
  translate({
    id: 'header.features.offlinePlayback.name',
    message: 'Offline Playback',
  }),
  translate({
    id: 'header.features.videoPlayback.name',
    message: 'Video Playback',
  }),
];

export const downloadButtons: DowloadButtonProps[] = [
  {
    link: 'https://apps.apple.com/app/id6740998246',
    img: '/img/appleStore.svg',
    title: translate({ id: 'download.store.name.apple', message: 'Apple Store' }),
  },
  {
    link: 'https://play.google.com/store/apps/details?id=top.mediacare.hifier',
    img: '/img/googlePlay.svg',
    title: translate({ id: 'download.store.name.google', message: 'Google Play' }),
  },
  {
    link: 'https://www.pgyer.com/hifier',
    img: '/img/androidApk.svg',
    title: translate({ id: 'download.store.name.android', message: 'Android Apk' }),
  },
];
