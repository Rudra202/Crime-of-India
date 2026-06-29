'use client';

import { motion } from 'framer-motion';
import { useYear } from '@/hooks/useYear';
import { Calendar } from 'lucide-react';

export default function YearSelector() {
  const { selectedYear, setSelectedYear, years } = useYear();

  return (
    <div className="flex items-center gap-3 justify-center">
      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 shrink-0">
        <Calendar className="w-4 h-4" />
        <span>Year:</span>
      </div>

      <div className="overflow-x-auto pb-1 scrollbar-thin">
        <div className="flex gap-2 w-max">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedYear('all')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
              selectedYear === 'all'
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/20'
            }`}
          >
            All Years
          </motion.button>

          {years.map((year) => (
            <motion.button
              key={year}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedYear(year)}
              className={`px-4 py-1.5 rounded-full text-sm font-mono font-medium transition-all whitespace-nowrap ${
                selectedYear === year
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                  : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/20'
              }`}
            >
              {year}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
