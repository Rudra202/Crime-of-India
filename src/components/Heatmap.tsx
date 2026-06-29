'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { CATEGORIES, STATES_DATA } from '@/data/crimes';
import { useYear } from '@/hooks/useYear';
import { getStateCategoryTotals } from '@/data/filters';

const PALETTE = ['#fef2f2','#fee2e2','#fecaca','#fca5a5','#f87171','#ef4444','#dc2626','#b91c1c','#991b1b','#7f1d1d'];

function getColor(value: number, max: number): string {
  if (max === 0) return PALETTE[0];
  const idx = Math.min(Math.floor((value / max) * 9), 9);
  return PALETTE[idx];
}

export default function Heatmap() {
  const { selectedYear } = useYear();

  const { matrix, maxVal, topStates } = useMemo(() => {
    const totals = getStateCategoryTotals(selectedYear);
    const states = Object.keys(totals).sort();
    const max = Math.max(...Object.values(totals).flatMap((cats) => Object.values(cats)), 1);
    return { matrix: totals, maxVal: max, topStates: states };
  }, [selectedYear]);

  const displayStates = topStates.length <= 30 ? topStates : topStates.slice(0, 15);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="group bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/5 dark:hover:shadow-orange-500/10 overflow-hidden"
    >
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Crime Heatmap</h3>
      <p className="text-xs text-gray-400 mb-4">Category × State intensity matrix</p>

      <div className="overflow-x-auto scrollbar-thin">
        <div className="min-w-[600px]">
          <div className="flex">
            <div className="w-28 shrink-0" />
            {CATEGORIES.map((cat) => (
              <div key={cat} className="flex-1 text-center text-[10px] font-medium text-gray-500 dark:text-gray-400 pb-2 px-1 truncate" title={cat}>
                {cat}
              </div>
            ))}
          </div>

          {displayStates.map((state) => {
            const cats = matrix[state] || {};
            return (
              <div key={state} className="flex items-center border-b border-gray-100 dark:border-white/5 py-1">
                <div className="w-28 shrink-0 text-xs text-gray-900 dark:text-white truncate pr-2" title={state}>
                  {state}
                </div>
                {CATEGORIES.map((cat) => {
                  const val = cats[cat] || 0;
                  return (
                    <div key={cat} className="flex-1 flex justify-center px-0.5">
                      <div
                        className="w-full h-5 rounded transition-transform duration-200 hover:scale-110 hover:ring-1 hover:ring-orange-400"
                        style={{ backgroundColor: getColor(val, maxVal) }}
                        title={`${state} - ${cat}: ${val.toLocaleString()}`}
                      />
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 mt-3 text-[10px] text-gray-400">
        <span>Low</span>
        {PALETTE.map((c, i) => (
          <div key={i} className="w-4 h-2 rounded" style={{ backgroundColor: c }} />
        ))}
        <span>High</span>
      </div>
    </motion.div>
  );
}
