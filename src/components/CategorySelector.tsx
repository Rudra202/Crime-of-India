'use client';

import { motion } from 'framer-motion';
import { useCategory } from '@/hooks/useCategory';
import { Filter } from 'lucide-react';

export default function CategorySelector() {
  const { selectedCategory, setSelectedCategory, categories } = useCategory();

  return (
    <div className="flex items-center gap-3 justify-center">
      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 shrink-0">
        <Filter className="w-4 h-4" />
        <span>Category:</span>
      </div>

      <div className="overflow-x-auto pb-1 scrollbar-thin">
        <div className="flex gap-2 w-max">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/20'
            }`}
          >
            All Categories
          </motion.button>

          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                  : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/20'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
