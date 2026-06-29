'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { CATEGORIES } from '@/data/crimes';
import { useTheme } from '@/hooks/useTheme';
import { useYear } from '@/hooks/useYear';
import { useCategory } from '@/hooks/useCategory';
import { getCategoryTotals } from '@/data/filters';

const CATEGORY_COLORS: Record<string, string> = {
  Theft: '#f97316', Assault: '#8b5cf6', Homicide: '#ef4444',
  Rape: '#ec4899', Kidnapping: '#f59e0b', Robbery: '#3b82f6',
  Cybercrime: '#06b6d4', 'Human Trafficking': '#10b981',
};

const tooltipStyle = { background: 'rgba(0,0,0,0.85)', border: 'none', borderRadius: 12, color: '#fff', fontSize: '13px' };

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function CategoryCharts() {
  const { theme } = useTheme();
  const { selectedYear } = useYear();
  const { selectedCategory } = useCategory();
  const isDark = theme === 'dark';
  const textColor = isDark ? '#e5e7eb' : '#374151';
  const gridColor = isDark ? '#374151' : '#e5e7eb';

  const categoryData = useMemo(() => {
    const catTotals = getCategoryTotals(selectedYear);
    const data = CATEGORIES.map((cat) => ({ category: cat, total: catTotals[cat] || 0 }));
    return data.sort((a, b) => b.total - a.total);
  }, [selectedYear]);

  const formatCrimes = (val: number) => {
    if (val >= 1000000) return (val / 1000000).toFixed(1) + 'M';
    if (val >= 1000) return (val / 1000).toFixed(1) + 'K';
    return val.toString();
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <motion.div variants={cardVariants} className="group bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/5 dark:hover:shadow-orange-500/10">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Crimes by Category</h3>
        <div className="h-[250px] sm:h-[300px] lg:h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData} layout="vertical" margin={{ left: 5, right: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis type="number" stroke={textColor} tick={{ fill: textColor, fontSize: 11 }} tickFormatter={formatCrimes} />
              <YAxis type="category" dataKey="category" stroke={textColor} tick={{ fill: textColor, fontSize: 11 }} width={90} />
            <Tooltip contentStyle={tooltipStyle} formatter={(val: any) => typeof val === 'number' ? val.toLocaleString() : val} />
            <Bar dataKey="total" radius={[0, 6, 6, 0]}>
              {categoryData.map((entry) => (
                <Cell
                  key={entry.category}
                  fill={selectedCategory !== 'all' && entry.category === selectedCategory ? '#f97316' : CATEGORY_COLORS[entry.category] || '#f97316'}
                  opacity={selectedCategory !== 'all' && entry.category !== selectedCategory ? 0.3 : 1}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div variants={cardVariants} className="group bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/5 dark:hover:shadow-orange-500/10">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Category Share</h3>
        <div className="h-[250px] sm:h-[300px] lg:h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={categoryData} dataKey="total" nameKey="category" cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} animationBegin={200} animationDuration={1000}>
              {categoryData.map((entry) => (
                <Cell key={entry.category} fill={CATEGORY_COLORS[entry.category] || '#f97316'} />
              ))}
            </Pie>
              <Tooltip contentStyle={tooltipStyle} formatter={(val: any) => typeof val === 'number' ? val.toLocaleString() : val} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap gap-3 justify-center mt-4">
          {categoryData.map((entry) => (
            <div key={entry.category} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[entry.category] || '#f97316' }} />
              <span className="text-xs text-gray-500 dark:text-gray-400">{entry.category}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
