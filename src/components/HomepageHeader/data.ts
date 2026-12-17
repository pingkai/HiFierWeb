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
  '/img/cloudDrive/quark.svg',
  '/img/cloudDrive/Navidrome.svg',
  '/img/cloudDrive/Emby.svg',
  '/img/cloudDrive/feiniuMusic.svg',
  '/img/cloudDrive/Jellyfin.svg',
  '/img/cloudDrive/samba-server.svg',
  '/img/cloudDrive/WebDav.svg',
];
export const features = [
  translate({
    id: 'header.features.carplay.name',
    message: 'CarPlay',
  }),
  translate({
    id: 'header.features.carplay.dlna',
    message: 'DLNA',
  }),
  translate({
    id: 'header.features.carplay.dop',
    message: 'DoP',
  }),
  translate({
    id: 'header.features.carplay.videoPlayback',
    message: 'Video Playback',
  }),
  translate({
    id: 'header.features.carplay.offlinePlayback',
    message: 'Offline Playback',
  }),
  translate({
    id: 'header.features.carplay.autoEq',
    message: 'autoEq',
  }),
  translate({
    id: 'header.features.carplay.bitPerfect',
    message: 'Bit perfect',
  }),
  translate({
    id: 'header.features.carplay.usbdac',
    message: 'USB-DAC',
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
