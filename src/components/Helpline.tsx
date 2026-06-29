'use client';

import { motion } from 'framer-motion';
import { Phone, Globe, Shield, Users, AlertTriangle, Heart, Car, Flame, Ambulance as AmbulanceIcon, Droplets } from 'lucide-react';
import { HELPLINES } from '@/data/crimes';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  '🖥️': Phone,
  '🌐': Globe,
  '⚖️': Shield,
  '👩': Users,
  '🆘': AlertTriangle,
  '👶': Heart,
  '🚔': Car,
  '🔥': Flame,
  '🚑': AmbulanceIcon,
  '🌊': Droplets,
};

export default function Helpline() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
    >
      {HELPLINES.map((item, i) => {
        const Icon = iconMap[item.icon] || Phone;
        return (
          <motion.div
            key={i}
            variants={itemVariants}
            whileHover={{ y: -4, scale: 1.02, transition: { duration: 0.2 } }}
            className="group relative bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 backdrop-blur-sm flex flex-col items-center text-center gap-3 transition-all duration-300 hover:border-orange-500/40 hover:shadow-lg hover:shadow-orange-500/5 dark:hover:shadow-orange-500/10 cursor-default overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-orange-500/0 to-orange-500/0 group-hover:from-orange-500/5 group-hover:to-transparent transition-all duration-500" />
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-1 group-hover:bg-orange-500/20 transition-colors duration-300 mx-auto">
                <Icon className="w-6 h-6 text-orange-500" />
              </div>
              <span className="block text-xl md:text-2xl font-bold text-gray-900 dark:text-white font-mono mt-2">
                {item.num}
              </span>
              <span className="block text-sm text-gray-500 dark:text-gray-400 mt-1">{item.label}</span>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
