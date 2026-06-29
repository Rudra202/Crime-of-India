'use client';

import { motion } from 'framer-motion';
import { TOTAL_CRIMES } from '@/data/crimes';
import AnimatedCounter from './AnimatedCounter';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

const statVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[80vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-[120px] pointer-events-none animate-[float_8s_ease-in-out_infinite]" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-orange-500/5 rounded-full blur-[100px] pointer-events-none animate-[float_10s_ease-in-out_infinite_1s]" />

      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-4 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-orange-500 via-orange-400 to-amber-500 bg-clip-text text-transparent leading-tight bg-[length:200%_200%] animate-[gradientShift_4s_ease_infinite]">
            India Crime<br className="sm:hidden" /> Analytics
          </h1>
        </motion.div>

        <motion.p variants={itemVariants} className="mt-4 text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          Comprehensive crime data across <strong className="text-orange-500">30 states</strong> &middot; 2018&ndash;2025 &middot; <strong className="text-orange-500">8</strong> crime categories
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {[
            { label: 'Total Crimes', value: <AnimatedCounter end={TOTAL_CRIMES} />, icon: '📊' },
            { label: 'States / UTs', value: '30', icon: '🗺️' },
            { label: 'Categories', value: '8', icon: '📁' },
            { label: 'Year Range', value: '2018–25', icon: '📅' },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              variants={statVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group bg-white dark:bg-white/5 backdrop-blur-sm border border-gray-200 dark:border-white/10 rounded-2xl p-5 shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-orange-500/5 dark:hover:shadow-orange-500/10"
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-2xl md:text-3xl font-mono font-bold text-orange-500">
                {stat.value}
              </div>
              <div className="text-xs text-gray-400 dark:text-gray-500 mt-1 uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
