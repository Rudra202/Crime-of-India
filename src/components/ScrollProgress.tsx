'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-16 left-0 right-0 h-[3px] z-50 origin-left bg-gradient-to-r from-orange-500 via-orange-400 to-amber-500"
      style={{ scaleX }}
    />
  );
}
