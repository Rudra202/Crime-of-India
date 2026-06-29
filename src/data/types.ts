export interface StateInfo {
  population: number;
  literacy: number;
}

export interface CrimeRecord {
  state: string;
  year: number;
  category: CrimeCategory;
  count: number;
  crimeRate: number;
  population: number;
}

export type CrimeCategory = 'Theft' | 'Assault' | 'Homicide' | 'Rape' | 'Kidnapping' | 'Robbery' | 'Cybercrime' | 'Human Trafficking';

export interface TrendEntry {
  year: number;
  category: CrimeCategory;
  total: number;
}

export interface NewsItem {
  title: string;
  category: string;
  state: string;
  severity: 'high' | 'medium' | 'low';
}

export interface HelplineItem {
  num: string;
  label: string;
  icon: string;
}

export interface StateYearEntry {
  state: string;
  year: number;
  total: number;
}
