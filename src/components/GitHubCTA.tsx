'use client';

import { motion } from 'framer-motion';

export default function GitHubCTA() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full max-w-3xl mx-auto mb-10 px-4"
    >
      <div className="w-full rounded-2xl border border-[#00F5A0]/30 shadow-[0_0_20px_-8px_#00F5A0/20] p-6 sm:p-8 md:p-10 flex flex-col items-center text-center"
        style={{ backgroundColor: '#0B0B0B' }}
      >
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="w-10 h-10 rounded-lg flex items-center justify-center shadow-md mb-5"
          style={{ backgroundColor: '#1B1B1B' }}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
        </motion.div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight mb-4 bg-gradient-to-r from-[#00F5A0] via-[#7ED957] to-[#F4B942] bg-clip-text text-transparent">
          Contribute on GitHub
        </h2>

        <p className="text-[#9CA3AF] text-sm sm:text-base md:text-base max-w-[600px] leading-relaxed mb-6">
          This project is open source. Found a bug, have a suggestion, or want to add a feature? Star, fork, or open an issue on GitHub.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
          <a
            href="https://github.com/Rudra202"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 h-12 w-[220px] max-w-full rounded-xl border border-white/10 px-5 transition-all duration-300 hover:scale-[1.02] text-white font-medium text-sm"
            style={{ backgroundColor: '#1B1B1B' }}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 fill-white"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            <span>@Rudra202</span>
          </a>

          <a
            href="https://github.com/Rudra202/india-crime"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 h-12 w-[240px] max-w-full rounded-xl px-5 transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_20px_-5px_#00E38C] font-semibold text-sm"
            style={{ backgroundColor: '#00E38C', color: '#000' }}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 fill-black"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            <span>Star on GitHub</span>
          </a>
        </div>

        <p className="text-[#7A7A7A] text-sm mt-5">
          All data, charts, and code are open. Contributions welcome.
        </p>
      </div>
    </motion.section>
  );
}
