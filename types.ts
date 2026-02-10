
export enum AppTab {
  HOME = 'home',
  WORSHIP = 'worship',
  COMMUNITY = 'community',
  LIBRARY = 'library'
}

export interface PrayerTime {
  name: string;
  time: string;
  icon: string;
}

export interface AzkarItem {
  id: number;
  title: string;
  count: string;
  icon: string;
}

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  revelationType: string;
  numberOfAyahs: number;
}
