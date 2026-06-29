'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { CATEGORIES, STATE_YEAR, YEARS } from '@/data/crimes';
import { useTheme } from '@/hooks/useTheme';
import { useYear } from '@/hooks/useYear';
import { getStateTotals, getStateCategoryTotals } from '@/data/filters';
import type { CrimeCategory } from '@/data/types';

const tooltipStyle = { background: 'rgba(0,0,0,0.85)', border: 'none', borderRadius: 12, color: '#fff', fontSize: '13px' };

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function StateCompare() {
  const { theme } = useTheme();
  const { selectedYear } = useYear();
  const isDark = theme === 'dark';
  const textColor = isDark ? '#e5e7eb' : '#374151';
  const gridColor = isDark ? '#374151' : '#e5e7eb';

  const states = Object.keys(getStateTotals('all')).sort();
  const [state1, setState1] = useState(states[0]);
  const [state2, setState2] = useState('Maharashtra');

  const stateCatTotals = useMemo(() => getStateCategoryTotals(selectedYear), [selectedYear]);

  const barData = useMemo(() => {
    return CATEGORIES.map((cat) => ({
      category: cat,
      [state1]: stateCatTotals[state1]?.[cat] || 0,
      [state2]: stateCatTotals[state2]?.[cat] || 0,
    }));
  }, [state1, state2, stateCatTotals]);

  const lineData = useMemo(() => {
    const s1Data = STATE_YEAR.filter((s) => s.state === state1);
    const s2Data = STATE_YEAR.filter((s) => s.state === state2);
    return YEARS.map((year) => ({
      year,
      [state1]: s1Data.find((d) => d.year === year)?.total || 0,
      [state2]: s2Data.find((d) => d.year === year)?.total || 0,
    }));
  }, [state1, state2]);

  const formatYAxis = (val: number) => {
    if (val >= 1000000) return (val / 1000000).toFixed(1) + 'M';
    if (val >= 1000) return (val / 1000).toFixed(1) + 'K';
    return val.toString();
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }} className="space-y-6">
      <motion.div variants={cardVariants} className="flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-[140px] sm:min-w-[200px]">
          <label className="block text-sm text-gray-500 dark:text-gray-400 mb-1.5 font-medium">State 1</label>
          <select value={state1} onChange={(e) => setState1(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all appearance-none cursor-pointer"
            style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.75rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.25rem' }}>
            {states.map((s) => (<option key={s} value={s}>{s}</option>))}
          </select>
        </div>
        <div className="flex-1 min-w-[140px] sm:min-w-[200px]">
          <label className="block text-sm text-gray-500 dark:text-gray-400 mb-1.5 font-medium">State 2</label>
          <select value={state2} onChange={(e) => setState2(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all appearance-none cursor-pointer"
            style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.75rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.25rem' }}>
            {states.map((s) => (<option key={s} value={s}>{s}</option>))}
          </select>
        </div>
      </motion.div>

      <motion.div variants={containerVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={cardVariants} className="group bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/5 dark:hover:shadow-orange-500/10 lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Multi-Dimension Comparison
          </h3>
          <div className="h-[250px] sm:h-[350px] lg:h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={barData} cx="50%" cy="50%" outerRadius="75%">
                <PolarGrid stroke={gridColor} />
                <PolarAngleAxis dataKey="category" stroke={textColor} tick={{ fill: textColor, fontSize: 10 }} />
                <PolarRadiusAxis stroke={textColor} tick={{ fill: textColor, fontSize: 9 }} tickFormatter={formatYAxis} />
                <Tooltip contentStyle={tooltipStyle} formatter={(val: any) => typeof val === 'number' ? val.toLocaleString() : val} />
                <Legend />
                <Radar name={state1} dataKey={state1} stroke="#f97316" fill="#f97316" fillOpacity={0.15} strokeWidth={2} />
                <Radar name={state2} dataKey={state2} stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </motion.div>

      <motion.div variants={containerVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={cardVariants} className="group bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/5 dark:hover:shadow-orange-500/10">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            <span className="text-orange-500">{state1}</span> vs <span className="text-blue-500">{state2}</span>
            {selectedYear !== 'all' && <span className="text-sm font-normal text-gray-400 ml-2">({selectedYear})</span>}
          </h3>
          <div className="h-[250px] sm:h-[350px] lg:h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="category" stroke={textColor} tick={{ fill: textColor, fontSize: 10 }} angle={-20} textAnchor="end" height={60} />
                <YAxis stroke={textColor} tick={{ fill: textColor, fontSize: 11 }} tickFormatter={formatYAxis} />
                <Tooltip contentStyle={tooltipStyle} formatter={(val: any) => typeof val === 'number' ? val.toLocaleString() : val} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey={state1} fill="#f97316" radius={[4, 4, 0, 0]} />
                <Bar dataKey={state2} fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div variants={cardVariants} className="group bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/5 dark:hover:shadow-orange-500/10">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Yearly Trends: <span className="text-orange-500">{state1}</span> vs <span className="text-blue-500">{state2}</span>
          </h3>
          <div className="h-[250px] sm:h-[350px] lg:h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData} margin={{ top: 5, right: 20, bottom: 5, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="year" stroke={textColor} tick={{ fill: textColor }} />
              <YAxis stroke={textColor} tick={{ fill: textColor, fontSize: 11 }} tickFormatter={formatYAxis} />
              <Tooltip contentStyle={tooltipStyle} formatter={(val: any) => typeof val === 'number' ? val.toLocaleString() : val} />
              <Legend />
              <Line type="monotone" dataKey={state1} stroke="#f97316" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: '#f97316' }} />
              <Line type="monotone" dataKey={state2} stroke="#3b82f6" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: '#3b82f6' }} />
            </LineChart>
          </ResponsiveContainer>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
