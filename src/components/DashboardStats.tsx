'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Activity, Map, FolderOpen, TrendingUp, Trophy, Users } from 'lucide-react';
import { STATES_DATA } from '@/data/crimes';
import { useYear } from '@/hooks/useYear';
import { useCategory } from '@/hooks/useCategory';
import { getTotalCrimes, getStateTotals, getCategoryTotals, getAvgCrimeRate, getMostAffectedState, getTopCategory } from '@/data/filters';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

interface StatItem {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  suffix?: string;
}

export default function DashboardStats() {
  const { selectedYear } = useYear();
  const { selectedCategory } = useCategory();

  const stats = useMemo(() => {
    const cat = selectedCategory;
    const totalCrimes = getTotalCrimes(selectedYear, cat);
    const totalPopulation = Object.values(STATES_DATA).reduce((sum, s) => sum + s.population, 0);
    const topCategory = getTopCategory(selectedYear);
    const avgRate = getAvgCrimeRate(selectedYear, cat);
    const mostAffected = getMostAffectedState(selectedYear, cat);

    const isFiltered = cat !== 'all';
    return [
      { label: isFiltered ? `Total ${cat} Crimes` : 'Total Crimes', value: totalCrimes.toLocaleString(), icon: Activity },
      { label: 'States Covered', value: '30', icon: Map },
      { label: isFiltered ? 'Top State' : 'Top Category', value: isFiltered ? mostAffected.state : topCategory.category, icon: FolderOpen },
      { label: 'Avg Crime Rate', value: avgRate, icon: TrendingUp, suffix: '/100k' },
      { label: 'Most Affected', value: mostAffected.state, icon: Trophy },
      { label: 'Total Population', value: totalPopulation.toLocaleString(), icon: Users },
    ];
  }, [selectedYear, selectedCategory]);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className="group relative bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/5 dark:hover:shadow-orange-500/10"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/0 to-orange-500/0 group-hover:from-orange-500/5 group-hover:to-amber-500/5 transition-all duration-500 pointer-events-none" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-500 dark:text-gray-400 text-sm font-medium">{stat.label}</span>
                <Icon className="w-5 h-5 text-orange-500/70 group-hover:text-orange-500 transition-colors duration-300" />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-gray-900 dark:text-white font-mono">
                  {stat.value}
                </span>
                {stat.suffix && (
                  <span className="text-sm text-gray-400 dark:text-gray-500">{stat.suffix}</span>
                )}
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
