import { STATE_TOTALS, STATES_DATA, STATE_YEAR, TREND_DATA, STATE_CATEGORY_TOTALS, CATEGORIES, YEARS, TOTAL_CRIMES } from './crimes';
import type { CrimeCategory } from './types';

function filterByYear<T extends { year: number }>(data: T[], year: number | 'all'): T[] {
  return year === 'all' ? data : data.filter((d) => d.year === year);
}

export function getYearTotal(year: number): number {
  return STATE_YEAR
    .filter((s) => s.year === year)
    .reduce((sum, s) => sum + s.total, 0);
}

export function getAllYearsTotal(): number {
  return TOTAL_CRIMES;
}

export function getTotalCrimes(year: number | 'all', category?: string): number {
  if (!category || category === 'all') {
    if (year === 'all') return getAllYearsTotal();
    return getYearTotal(year);
  }

  if (year === 'all') {
    return Object.values(STATE_CATEGORY_TOTALS)
      .reduce((sum, cats) => sum + (cats[category as CrimeCategory] || 0), 0);
  }

  const entry = TREND_DATA.find((t) => t.year === year && t.category === category);
  return entry?.total || 0;
}

export function getStateTotals(year: number | 'all', category?: string): Record<string, number> {
  const isAllCat = !category || category === 'all';

  if (isAllCat) {
    if (year === 'all') return STATE_TOTALS;
    const result: Record<string, number> = {};
    STATE_YEAR
      .filter((s) => s.year === year)
      .forEach((s) => { result[s.state] = (result[s.state] || 0) + s.total; });
    return result;
  }

  const catTotals = getStateCategoryTotals(year);
  const result: Record<string, number> = {};
  Object.entries(catTotals).forEach(([state, cats]) => {
    result[state] = cats[category as CrimeCategory] || 0;
  });
  return result;
}

export function getTrendData(year: number | 'all', category?: string) {
  let data = year === 'all' ? TREND_DATA : TREND_DATA.filter((t) => t.year === year);
  if (category && category !== 'all') {
    data = data.filter((t) => t.category === category);
  }
  return data;
}

export function getCategoryTotals(year: number | 'all'): Record<string, number> {
  if (year === 'all') {
    const result: Record<string, number> = {};
    Object.values(STATE_CATEGORY_TOTALS).forEach((cats) => {
      Object.entries(cats).forEach(([k, v]) => { result[k] = (result[k] || 0) + v; });
    });
    return result;
  }

  const result: Record<string, number> = {};
  CATEGORIES.forEach((cat) => {
    const entry = TREND_DATA.find((t) => t.year === year && t.category === cat);
    result[cat] = entry?.total || 0;
  });
  return result;
}

export function getStateCategoryTotals(year: number | 'all'): Record<string, Record<string, number>> {
  if (year === 'all') return STATE_CATEGORY_TOTALS;

  const result: Record<string, Record<string, number>> = {};
  const yearTotal = getYearTotal(year);

  Object.entries(STATE_CATEGORY_TOTALS).forEach(([state, cats]) => {
    const stateYearEntry = STATE_YEAR.find((s) => s.state === state && s.year === year);
    const stateYearTotal = stateYearEntry?.total || 0;

    if (yearTotal === 0) {
      result[state] = {};
      CATEGORIES.forEach((cat) => { result[state][cat] = 0; });
      return;
    }

    const ratio = STATE_TOTALS[state] > 0 ? stateYearTotal / STATE_TOTALS[state] : 0;
    result[state] = {};
    CATEGORIES.forEach((cat) => {
      result[state][cat] = Math.round((cats[cat as CrimeCategory] || 0) * ratio);
    });
  });

  return result;
}

export function getTopCategory(year: number | 'all'): { category: string; total: number } {
  const catTotals = getCategoryTotals(year);
  let top = '', topVal = 0;
  Object.entries(catTotals).forEach(([k, v]) => {
    if (v > topVal) { topVal = v; top = k; }
  });
  return { category: top, total: topVal };
}

export function getMostAffectedState(year: number | 'all', category?: string): { state: string; total: number } {
  const stateTotals = getStateTotals(year, category);
  let top = '', topVal = 0;
  Object.entries(stateTotals).forEach(([k, v]) => {
    if (v > topVal) { topVal = v; top = k; }
  });
  return { state: top, total: topVal };
}

export function getAvgCrimeRate(year: number | 'all', category?: string): string {
  const total = getTotalCrimes(year, category);
  const totalPop = Object.values(STATES_DATA).reduce((s, d) => s + d.population, 0);
  return ((total / totalPop) * 100000).toFixed(1);
}
