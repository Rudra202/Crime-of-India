'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { TREND_DATA, CATEGORIES, YEARS } from '@/data/crimes';
import { useTheme } from '@/hooks/useTheme';
import { useYear } from '@/hooks/useYear';
import { useCategory } from '@/hooks/useCategory';
import { getCategoryTotals, getTrendData, getTotalCrimes } from '@/data/filters';

const CATEGORY_COLORS: Record<string, string> = {
  Theft: '#f97316', Assault: '#8b5cf6', Homicide: '#ef4444',
  Rape: '#ec4899', Kidnapping: '#f59e0b', Robbery: '#3b82f6',
  Cybercrime: '#06b6d4', 'Human Trafficking': '#10b981',
};

const tooltipStyle = { background: 'rgba(0,0,0,0.85)', border: 'none', borderRadius: 12, color: '#fff', fontSize: '13px' };

export default function YearlyTrends() {
  const { theme } = useTheme();
  const { selectedYear } = useYear();
  const { selectedCategory } = useCategory();
  const isDark = theme === 'dark';
  const textColor = isDark ? '#e5e7eb' : '#374151';
  const gridColor = isDark ? '#374151' : '#e5e7eb';
  const [selected, setSelected] = useState('All');

  const chartData = useMemo(() => {
    if (selectedYear !== 'all') {
      if (selectedCategory !== 'all') {
        const total = getTotalCrimes(selectedYear, selectedCategory);
        return [{ category: selectedCategory, total }];
      }
      const catTotals = getCategoryTotals(selectedYear);
      return CATEGORIES.map((cat) => ({
        category: cat,
        total: catTotals[cat] || 0,
      })).sort((a, b) => b.total - a.total);
    }
    if (selectedCategory !== 'all') {
      const trend = getTrendData('all', selectedCategory);
      return trend.map((t) => ({ year: t.year, total: t.total }));
    }
    return YEARS.map((year) => {
      const row: Record<string, number | string> = { year };
      CATEGORIES.forEach((cat) => {
        const entry = TREND_DATA.find((d) => d.year === year && d.category === cat);
        row[cat] = entry?.total || 0;
      });
      return row;
    });
  }, [selectedYear, selectedCategory]);

  const isSingleCategory = selectedCategory !== 'all';
  const categories = isSingleCategory ? [selectedCategory] : ['All', ...CATEGORIES];

  const formatYAxis = (val: number) => {
    if (val >= 1000000) return (val / 1000000).toFixed(1) + 'M';
    if (val >= 1000) return (val / 1000).toFixed(1) + 'K';
    return val.toString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="group bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/5 dark:hover:shadow-orange-500/10"
    >
      {!isSingleCategory && (
        <div className="overflow-x-auto pb-2 mb-4 -mx-2 px-2 scrollbar-thin">
          <div className="flex gap-2 w-max">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setSelected(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                  selected === cat
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                    : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/20'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>
      )}

      <div className="h-[250px] sm:h-[350px] lg:h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
        {selectedYear !== 'all' ? (
          <BarChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="category" stroke={textColor} tick={{ fill: textColor, fontSize: 11 }} />
            <YAxis stroke={textColor} tick={{ fill: textColor, fontSize: 11 }} tickFormatter={formatYAxis} />
            <Tooltip contentStyle={tooltipStyle} formatter={(val: any) => typeof val === 'number' ? val.toLocaleString() : val} />
            <Bar dataKey="total" fill="#f97316" radius={[4, 4, 0, 0]}>
              {chartData.map((entry: any, i: number) => (
                <Cell key={i} fill={CATEGORY_COLORS[entry.category] || '#f97316'} />
              ))}
            </Bar>
          </BarChart>
        ) : (
          <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="year" stroke={textColor} tick={{ fill: textColor, fontSize: 12 }} padding={{ left: 10, right: 10 }} />
            <YAxis stroke={textColor} tick={{ fill: textColor, fontSize: 11 }} tickFormatter={formatYAxis} />
            <Tooltip contentStyle={tooltipStyle} formatter={(val: any) => typeof val === 'number' ? val.toLocaleString() : val} />
            {selected === 'All'
              ? CATEGORIES.map((cat) => (
                  <Line key={cat} type="monotone" dataKey={cat} stroke={CATEGORY_COLORS[cat]} strokeWidth={2} dot={false} connectNulls />
                ))
              : (
                <>
                  <defs>
                    <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f97316" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Line type="monotone" dataKey={selected} stroke="#f97316" strokeWidth={3} dot={{ fill: '#f97316', r: 5, strokeWidth: 2, stroke: isDark ? '#1c1c28' : '#fff' }} activeDot={{ r: 7, fill: '#f97316', stroke: isDark ? '#1c1c28' : '#fff', strokeWidth: 2 }} connectNulls />
                </>
              )}
          </LineChart>
        )}
      </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
