'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { YEARS } from '@/data/crimes';

type YearSelection = number | 'all';

interface YearContextType {
  selectedYear: YearSelection;
  setSelectedYear: (year: YearSelection) => void;
  years: number[];
}

const YearContext = createContext<YearContextType>({
  selectedYear: 'all',
  setSelectedYear: () => {},
  years: YEARS,
});

export function YearProvider({ children }: { children: ReactNode }) {
  const [selectedYear, setSelectedYear] = useState<YearSelection>('all');

  return (
    <YearContext.Provider value={{ selectedYear, setSelectedYear, years: YEARS }}>
      {children}
    </YearContext.Provider>
  );
}

export function useYear() {
  return useContext(YearContext);
}
