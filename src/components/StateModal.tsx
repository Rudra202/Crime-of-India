'use client';

import { useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, Users, BookOpen } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { CATEGORIES, STATE_YEAR, STATES_DATA, YEARS } from '@/data/crimes';
import { useTheme } from '@/hooks/useTheme';
import { getStateCategoryTotals } from '@/data/filters';
import type { CrimeCategory } from '@/data/types';

const tooltipStyle = { background: 'rgba(0,0,0,0.85)', border: 'none', borderRadius: 12, color: '#fff', fontSize: '13px' };

const CATEGORY_COLORS: Record<string, string> = {
  Theft: '#f97316', Assault: '#8b5cf6', Homicide: '#ef4444',
  Rape: '#ec4899', Kidnapping: '#f59e0b', Robbery: '#3b82f6',
  Cybercrime: '#06b6d4', 'Human Trafficking': '#10b981',
};

export default function StateModal({ state, onClose }: { state: string | null; onClose: () => void }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const textColor = isDark ? '#e5e7eb' : '#374151';
  const gridColor = isDark ? '#374151' : '#e5e7eb';

  useEffect(() => {
    if (state) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [state]);

  const info = state ? STATES_DATA[state] : null;

  const catData = useMemo(() => {
    if (!state) return [];
    const totals = getStateCategoryTotals('all');
    const cats = totals[state] || {};
    return CATEGORIES.map((cat) => ({ category: cat, total: cats[cat] || 0 })).sort((a, b) => b.total - a.total);
  }, [state]);

  const trendData = useMemo(() => {
    if (!state) return [];
    return YEARS.map((year) => {
      const entry = STATE_YEAR.find((s) => s.state === state && s.year === year);
      return { year, total: entry?.total || 0 };
    });
  }, [state]);

  const formatCrimes = (val: number) => {
    if (val >= 1000000) return (val / 1000000).toFixed(1) + 'M';
    if (val >= 1000) return (val / 1000).toFixed(1) + 'K';
    return val.toString();
  };

  return (
    <AnimatePresence>
      {state && info && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-white dark:bg-[#13131a] border border-gray-200 dark:border-white/10 rounded-2xl shadow-2xl"
          >
            <div className="sticky top-0 bg-white dark:bg-[#13131a] z-10 flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/10">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{state}</h2>
                <p className="text-sm text-gray-400">Crime statistics overview</p>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-white/10 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 text-center">
                  <Users className="w-5 h-5 text-orange-500 mx-auto mb-1" />
                  <p className="text-lg font-bold font-mono text-gray-900 dark:text-white">{(info.population / 1000000).toFixed(1)}M</p>
                  <p className="text-xs text-gray-400">Population</p>
                </div>
                <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 text-center">
                  <BookOpen className="w-5 h-5 text-orange-500 mx-auto mb-1" />
                  <p className="text-lg font-bold font-mono text-gray-900 dark:text-white">{info.literacy}%</p>
                  <p className="text-xs text-gray-400">Literacy Rate</p>
                </div>
                <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 text-center">
                  <TrendingUp className="w-5 h-5 text-orange-500 mx-auto mb-1" />
                  <p className="text-lg font-bold font-mono text-gray-900 dark:text-white">{((catData.reduce((s, d) => s + d.total, 0) / info.population) * 100000).toFixed(1)}</p>
                  <p className="text-xs text-gray-400">Crime Rate</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Crimes by Category</h3>
                <div className="h-[200px] sm:h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={catData} layout="vertical" margin={{ left: 5, right: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                      <XAxis type="number" stroke={textColor} tick={{ fill: textColor, fontSize: 10 }} tickFormatter={formatCrimes} />
                      <YAxis type="category" dataKey="category" stroke={textColor} tick={{ fill: textColor, fontSize: 10 }} width={90} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(val: any) => typeof val === 'number' ? val.toLocaleString() : val} />
                      <Bar dataKey="total" radius={[0, 4, 4, 0]}>
                        {catData.map((entry) => (
                          <rect key={entry.category} fill={CATEGORY_COLORS[entry.category] || '#f97316'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Yearly Trend</h3>
                <div className="h-[200px] sm:h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData} margin={{ top: 5, right: 15, bottom: 5, left: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                      <XAxis dataKey="year" stroke={textColor} tick={{ fill: textColor, fontSize: 11 }} />
                      <YAxis stroke={textColor} tick={{ fill: textColor, fontSize: 10 }} tickFormatter={formatCrimes} width={45} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(val: any) => typeof val === 'number' ? val.toLocaleString() : val} />
                      <Line type="monotone" dataKey="total" stroke="#f97316" strokeWidth={2.5} dot={{ fill: '#f97316', r: 3 }} activeDot={{ r: 5, fill: '#f97316' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
