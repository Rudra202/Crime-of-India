'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, BarChart3, Map, List, Phone, Menu, X } from 'lucide-react';

const links = [
  { href: '#home', label: 'Home', icon: Home },
  { href: '#dashboard', label: 'Dashboard', icon: BarChart3 },
  { href: '#map', label: 'Map', icon: Map },
  { href: '#states', label: 'States', icon: List },
  { href: '#helpline', label: 'Helpline', icon: Phone },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  const handleClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-4 left-4 z-50 w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20 md:hidden"
        aria-label="Navigation menu"
      >
        {open ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed bottom-20 left-4 z-50 bg-white dark:bg-[#13131a] border border-gray-200 dark:border-white/10 rounded-2xl shadow-2xl p-2 md:hidden"
          >
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.href}
                  onClick={() => handleClick(link.href)}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm text-gray-700 dark:text-gray-300 hover:bg-orange-50 dark:hover:bg-orange-500/10 hover:text-orange-500 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
