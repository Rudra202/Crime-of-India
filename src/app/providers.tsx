'use client';

import { ThemeProvider } from '@/hooks/useTheme';
import { YearProvider } from '@/hooks/useYear';
import { CategoryProvider } from '@/hooks/useCategory';
import { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <YearProvider>
        <CategoryProvider>
          {children}
        </CategoryProvider>
      </YearProvider>
    </ThemeProvider>
  );
}
