'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { CATEGORIES } from '@/data/crimes';

type CategorySelection = string | 'all';

interface CategoryContextType {
  selectedCategory: CategorySelection;
  setSelectedCategory: (cat: CategorySelection) => void;
  categories: readonly string[];
}

const CategoryContext = createContext<CategoryContextType>({
  selectedCategory: 'all',
  setSelectedCategory: () => {},
  categories: CATEGORIES,
});

export function CategoryProvider({ children }: { children: ReactNode }) {
  const [selectedCategory, setSelectedCategory] = useState<CategorySelection>('all');

  return (
    <CategoryContext.Provider value={{ selectedCategory, setSelectedCategory, categories: CATEGORIES }}>
      {children}
    </CategoryContext.Provider>
  );
}

export function useCategory() {
  return useContext(CategoryContext);
}
