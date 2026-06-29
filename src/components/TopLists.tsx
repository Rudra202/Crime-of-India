'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Skull, ShieldCheck, TrendingUp, TrendingDown } from 'lucide-react';
import { STATES_DATA } from '@/data/crimes';
import { useYear } from '@/hooks/useYear';
import { useCategory } from '@/hooks/useCategory';
import { getStateTotals, getStateCategoryTotals } from '@/data/filters';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

export default function TopLists() {
  const { selectedYear } = useYear();
  const { selectedCategory } = useCategory();

  const { mostDangerous, safest } = useMemo(() => {
    let stateTotals: Record<string, number>;

    if (selectedCategory === 'all') {
      stateTotals = getStateTotals(selectedYear);
    } else {
      const catTotals = getStateCategoryTotals(selectedYear);
      stateTotals = {};
      Object.entries(catTotals).forEach(([state, cats]) => {
        stateTotals[state] = cats[selectedCategory] || 0;
      });
    }

    const withRate = Object.entries(stateTotals).map(([state, total]) => {
      const pop = STATES_DATA[state]?.population || 1;
      const rate = (total / pop) * 100000;
      return { state, total, rate };
    });

    const sorted = [...withRate].sort((a, b) => b.rate - a.rate);
    return {
      mostDangerous: sorted.slice(0, 5),
      safest: sorted.slice(-5).reverse(),
    };
  }, [selectedYear, selectedCategory]);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      <motion.div variants={cardVariants} className="group bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 hover:border-red-500/30 hover:shadow-lg hover:shadow-red-500/5 dark:hover:shadow-red-500/10">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
            <Skull className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Most Dangerous States</h3>
            <p className="text-xs text-gray-400">Highest crime rate per capita</p>
          </div>
        </div>
        <div className="space-y-3">
          {mostDangerous.map((item, i) => (
            <div key={item.state} className="flex items-center gap-3">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                i === 0 ? 'bg-red-500 text-white' : i === 1 ? 'bg-red-400 text-white' : i === 2 ? 'bg-red-300 text-white' : 'bg-gray-100 dark:bg-white/10 text-gray-500'
              }`}>
                {i + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.state}</p>
                <p className="text-xs text-gray-400">{item.rate.toFixed(1)} per 100k</p>
              </div>
              <TrendingUp className="w-4 h-4 text-red-400 shrink-0" />
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div variants={cardVariants} className="group bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/5 dark:hover:shadow-emerald-500/10">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Safest States</h3>
            <p className="text-xs text-gray-400">Lowest crime rate per capita</p>
          </div>
        </div>
        <div className="space-y-3">
          {safest.map((item, i) => (
            <div key={item.state} className="flex items-center gap-3">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                i === 0 ? 'bg-emerald-500 text-white' : i === 1 ? 'bg-emerald-400 text-white' : i === 2 ? 'bg-emerald-300 text-white' : 'bg-gray-100 dark:bg-white/10 text-gray-500'
              }`}>
                {i + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.state}</p>
                <p className="text-xs text-gray-400">{item.rate.toFixed(1)} per 100k</p>
              </div>
              <TrendingDown className="w-4 h-4 text-emerald-400 shrink-0" />
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
