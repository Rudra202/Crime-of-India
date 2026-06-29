'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronUp, ChevronDown, Search } from 'lucide-react';
import { STATES_DATA } from '@/data/crimes';
import { useYear } from '@/hooks/useYear';
import { useCategory } from '@/hooks/useCategory';
import { getStateTotals, getTotalCrimes } from '@/data/filters';
import StateModal from './StateModal';

type SortKey = 'state' | 'crimes' | 'population' | 'crimeRate' | 'literacy';
type SortDir = 'asc' | 'desc';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.015 } },
};

const rowVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' as const } },
};

const columns: { key: SortKey; label: string }[] = [
  { key: 'state', label: 'State' },
  { key: 'crimes', label: 'Total Crimes' },
  { key: 'population', label: 'Population' },
  { key: 'crimeRate', label: 'Crime Rate' },
  { key: 'literacy', label: 'Literacy Rate' },
];

export default function StateTable() {
  const { selectedYear } = useYear();
  const { selectedCategory } = useCategory();
  const [sortKey, setSortKey] = useState<SortKey>('crimes');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [search, setSearch] = useState('');
  const [modalState, setModalState] = useState<string | null>(null);

  const stateTotals = useMemo(() => getStateTotals(selectedYear, selectedCategory), [selectedYear, selectedCategory]);

  const sortedStates = useMemo(() => {
    const states = Object.keys(stateTotals);
    return states
      .filter((s) => s.toLowerCase().includes(search.toLowerCase()))
      .map((state) => {
        const crimes = stateTotals[state] || 0;
        const pop = STATES_DATA[state]?.population || 0;
        const literacy = STATES_DATA[state]?.literacy || 0;
        const crimeRate = pop > 0 ? (crimes / pop) * 100000 : 0;
        return { state, crimes, population: pop, crimeRate: +crimeRate.toFixed(1), literacy };
      })
      .sort((a, b) => {
        const dir = sortDir === 'asc' ? 1 : -1;
        if (a[sortKey] < b[sortKey]) return -1 * dir;
        if (a[sortKey] > b[sortKey]) return 1 * dir;
        return 0;
      });
  }, [stateTotals, sortKey, sortDir, search]);

  const handleSort = (key: SortKey) => {
    if (key === sortKey) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir(key === 'state' ? 'asc' : 'desc'); }
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }} className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl backdrop-blur-sm overflow-hidden">
      <div className="p-4 border-b border-gray-200 dark:border-white/5">
        <div className="relative w-full sm:max-w-sm md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search states..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-2 text-sm bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-orange-500/50 transition-colors" />
        </div>
      </div>
      {/* Desktop table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-white/[0.02]">
              {columns.map((col) => (
                <th key={col.key} onClick={() => handleSort(col.key)} className="text-left py-3.5 px-4 text-gray-500 dark:text-gray-400 font-medium cursor-pointer hover:text-orange-500 transition-colors select-none">
                  <div className="flex items-center gap-1.5">
                    {col.label}
                    {sortKey === col.key ? (sortDir === 'asc' ? <ChevronUp className="w-3.5 h-3.5 text-orange-500" /> : <ChevronDown className="w-3.5 h-3.5 text-orange-500" />) : null}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedStates.map((row, i) => (
              <motion.tr
                key={row.state}
                variants={rowVariants}
                onClick={() => setModalState(row.state)}
                className="group border-b border-gray-100 dark:border-white/5 hover:bg-orange-50 dark:hover:bg-orange-500/5 transition-colors cursor-pointer"
              >
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400 font-mono w-5">{i + 1}.</span>
                    <span className="text-gray-900 dark:text-white font-medium">{row.state}</span>
                  </div>
                </td>
                <td className="py-3.5 px-4"><span className="text-gray-900 dark:text-white font-mono">{row.crimes.toLocaleString()}</span></td>
                <td className="py-3.5 px-4"><span className="text-gray-900 dark:text-white font-mono">{row.population.toLocaleString()}</span></td>
                <td className="py-3.5 px-4"><span className="font-mono text-gray-900 dark:text-white">{row.crimeRate}</span><span className="text-xs text-gray-400 ml-0.5">/100k</span></td>
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-gray-900 dark:text-white min-w-[2.5rem]">{row.literacy}%</span>
                    <div className="w-16 sm:w-20 lg:w-32 h-1.5 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-500" style={{ width: `${row.literacy}%` }} />
                    </div>
                  </div>
                </td>
              </motion.tr>
            ))}
            {sortedStates.length === 0 && <tr><td colSpan={5} className="text-center py-8 text-gray-400">No states match your search</td></tr>}
          </tbody>
        </table>
      </div>

      {/* Mobile card layout */}
      <div className="sm:hidden divide-y divide-gray-100 dark:divide-white/5">
        {sortedStates.map((row, i) => (
          <div
            key={row.state}
            onClick={() => setModalState(row.state)}
            className="px-4 py-3 hover:bg-orange-50 dark:hover:bg-orange-500/5 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 font-mono">{i + 1}.</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">{row.state}</span>
              </div>
              <span className="text-xs text-gray-400">{row.crimeRate}/100k</span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>{row.crimes.toLocaleString()} crimes</span>
              <span>Pop: {(row.population / 1000000).toFixed(1)}M</span>
              <span>Lit: {row.literacy}%</span>
            </div>
          </div>
        ))}
        {sortedStates.length === 0 && <div className="text-center py-8 text-gray-400 text-sm">No states match your search</div>}
      </div>

      <StateModal state={modalState} onClose={() => setModalState(null)} />
    </motion.div>
  );
}
