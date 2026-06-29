'use client';

import { motion } from 'framer-motion';
import { NEWS } from '@/data/crimes';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

const severityStyles: Record<string, { bg: string; text: string; border: string }> = {
  high: { bg: 'bg-red-500/10', text: 'text-red-500', border: 'border-red-500/20' },
  medium: { bg: 'bg-orange-500/10', text: 'text-orange-500', border: 'border-orange-500/20' },
  low: { bg: 'bg-green-500/10', text: 'text-green-500', border: 'border-green-500/20' },
};

const severityDot: Record<string, string> = {
  high: 'bg-red-500',
  medium: 'bg-orange-500',
  low: 'bg-green-500',
};

export default function NewsFeed() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {NEWS.map((item, i) => {
        const severity = severityStyles[item.severity];
        return (
          <motion.div
            key={i}
            variants={itemVariants}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className="group relative bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-5 backdrop-blur-sm flex flex-col gap-3 transition-all duration-300 hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/5 dark:hover:shadow-orange-500/10"
          >
            <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-gradient-to-r from-orange-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="flex items-center justify-between">
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border flex items-center gap-1.5 ${severity.bg} ${severity.text} ${severity.border}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${severityDot[item.severity]}`} />
                {item.severity}
              </span>
              <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">{item.category}</span>
            </div>
            <p className="text-sm text-gray-900 dark:text-white leading-relaxed">{item.title}</p>
            <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500 mt-auto">
              <span>📍</span>
              <span>{item.state}</span>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
