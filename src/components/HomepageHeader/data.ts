import { translate } from '@docusaurus/Translate';
export interface DowloadButtonProps {
  link: string;
  img: string;
  title: string;
}
export const sourceIncon = [
  {
    img: '/img/cloudDrive/AliPanDrive.svg',
    alt: translate({ id: 'cloudDrive.alipan.name', message: 'AliPan' }),
  },
  {
    img: '/img/cloudDrive/BaiduPan.svg',
    alt: translate({ id: 'cloudDrive.baidupan.name', message: 'Baidu Netdisk' }),
  },
  {
    img: '/img/cloudDrive/BoxDrive.svg',
    alt: translate({ id: 'cloudDrive.box.name', message: 'Box' }),
  },
  {
    img: '/img/cloudDrive/Dropbox.svg',
    alt: translate({ id: 'cloudDrive.dropbox.name', message: 'Dropbox' }),
  },
  {
    img: '/img/cloudDrive/Google_Drive.svg',
    alt: translate({ id: 'cloudDrive.googleDrive.name', message: 'Google Drive' }),
  },
  {
    img: '/img/cloudDrive/guangyapan.svg',
    alt: translate({ id: 'cloudDrive.guangyapan.name', message: 'Guangya Pan' }),
  },
  {
    img: '/img/cloudDrive/OneDrive.svg',
    alt: translate({ id: 'cloudDrive.onedrive.name', message: 'OneDrive' }),
  },
  {
    img: '/img/cloudDrive/Pan115.svg',
    alt: translate({ id: 'cloudDrive.pan115.name', message: '115 Cloud Drive' }),
  },
  {
    img: '/img/cloudDrive/pCloud.svg',
    alt: translate({ id: 'cloudDrive.pcloud.name', message: 'pCloud' }),
  },
  // {
  //   img: '/img/cloudDrive/quark.svg',
  //   alt: translate({ id: 'cloudDrive.quark.name', message: 'Quark Drive' }),
  // },
  {
    img: '/img/cloudDrive/Navidrome.svg',
    alt: translate({ id: 'cloudDrive.navidrome.name', message: 'Navidrome' }),
  },
  {
    img: '/img/cloudDrive/Emby.svg',
    alt: translate({ id: 'cloudDrive.emby.name', message: 'Emby' }),
  },
  {
    img: '/img/cloudDrive/feiniuMusic.svg',
    alt: translate({ id: 'cloudDrive.feiniuMusic.name', message: 'Feiniu Music' }),
  },
  {
    img: '/img/cloudDrive/Jellyfin.svg',
    alt: translate({ id: 'cloudDrive.jellyfin.name', message: 'Jellyfin' }),
  },
  {
    img: '/img/cloudDrive/samba-server.svg',
    alt: translate({ id: 'cloudDrive.samba.name', message: 'Samba (SMB)' }),
  },
  {
    img: '/img/cloudDrive/WebDav.svg',
    alt: translate({ id: 'cloudDrive.webdav.name', message: 'WebDAV' }),
  },
];
export const features = [
  translate({
    id: 'header.features.bitPerfect.name',
    message: 'Bit-Perfect',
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
    title: translate({ id: 'download.store.name.android', message: 'Android APK' }),
  },
];
