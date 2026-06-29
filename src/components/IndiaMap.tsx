'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { STATES_DATA } from '@/data/crimes';
import { useYear } from '@/hooks/useYear';
import { useCategory } from '@/hooks/useCategory';
import { getStateTotals, getStateCategoryTotals } from '@/data/filters';

const STATE_PATHS: Record<string, string> = {
  'Andhra Pradesh': 'M190 280 L210 280 L220 300 L215 320 L200 330 L185 320 L180 300 Z',
  'Arunachal Pradesh': 'M340 60 L370 55 L380 70 L375 85 L360 90 L345 80 Z',
  'Assam': 'M290 90 L320 85 L335 95 L330 110 L310 115 L295 105 Z',
  'Bihar': 'M230 130 L260 125 L270 140 L265 155 L240 158 L225 145 Z',
  'Chhattisgarh': 'M210 200 L240 195 L250 215 L245 235 L220 240 L200 225 Z',
  'Delhi': 'M215 115 L225 113 L228 118 L218 120 Z',
  'Goa': 'M165 260 L178 258 L180 265 L167 267 Z',
  'Gujarat': 'M120 200 L150 190 L165 210 L160 240 L140 250 L125 235 L115 215 Z',
  'Haryana': 'M210 110 L230 108 L235 120 L215 125 Z',
  'Himachal Pradesh': 'M205 70 L230 65 L240 80 L225 95 L200 90 Z',
  'Jammu & Kashmir': 'M190 10 L230 5 L250 20 L245 45 L220 55 L200 45 L185 30 Z',
  'Jharkhand': 'M230 170 L255 165 L265 180 L260 195 L235 200 L225 185 Z',
  'Karnataka': 'M170 310 L200 305 L210 330 L205 355 L180 360 L165 340 Z',
  'Kerala': 'M175 350 L195 348 L200 370 L190 385 L180 380 L172 365 Z',
  'Madhya Pradesh': 'M170 175 L210 165 L230 170 L235 190 L220 210 L190 215 L175 200 L165 185 Z',
  'Maharashtra': 'M155 240 L190 230 L210 240 L215 265 L205 290 L180 295 L160 280 L150 260 Z',
  'Manipur': 'M305 100 L325 95 L330 110 L320 120 L310 115 Z',
  'Meghalaya': 'M280 95 L300 90 L310 100 L305 110 L290 108 Z',
  'Mizoram': 'M315 120 L330 115 L340 130 L330 140 L320 135 Z',
  'Nagaland': 'M300 75 L320 70 L330 80 L325 90 L310 88 Z',
  'Odisha': 'M230 230 L255 220 L270 240 L265 265 L240 270 L225 255 Z',
  'Punjab': 'M200 80 L220 75 L225 90 L210 100 L195 95 Z',
  'Rajasthan': 'M140 130 L180 120 L190 145 L185 170 L160 175 L140 165 L130 150 Z',
  'Sikkim': 'M275 75 L288 72 L292 80 L285 85 Z',
  'Tamil Nadu': 'M190 360 L215 355 L225 375 L220 395 L200 400 L185 390 L180 370 Z',
  'Telangana': 'M190 270 L215 262 L225 278 L220 295 L200 300 L185 290 Z',
  'Tripura': 'M280 110 L295 105 L300 115 L295 125 L285 122 Z',
  'Uttar Pradesh': 'M180 100 L220 90 L230 105 L235 125 L215 130 L190 135 L175 120 Z',
  'Uttarakhand': 'M205 85 L225 80 L235 90 L230 100 L215 105 L200 100 Z',
  'West Bengal': 'M255 120 L280 110 L290 125 L285 145 L265 155 L250 140 Z',
};

const PALETTE = ['#fef2f2','#fee2e2','#fecaca','#fca5a5','#f87171','#ef4444','#dc2626','#b91c1c','#991b1b','#7f1d1d'];

function getColor(value: number, max: number): string {
  if (max === 0) return PALETTE[0];
  const idx = Math.min(Math.floor((value / max) * 9), 9);
  return PALETTE[idx];
}

export default function IndiaMap() {
  const { selectedYear } = useYear();
  const { selectedCategory } = useCategory();
  const [tooltip, setTooltip] = useState<{ state: string; rate: string } | null>(null);

  const stateData = useMemo(() => {
    let totals: Record<string, number>;
    if (selectedCategory === 'all') {
      totals = getStateTotals(selectedYear);
    } else {
      const catTotals = getStateCategoryTotals(selectedYear);
      totals = {};
      Object.entries(catTotals).forEach(([state, cats]) => {
        totals[state] = cats[selectedCategory] || 0;
      });
    }

    const withRate = Object.entries(totals).map(([state, total]) => {
      const pop = STATES_DATA[state]?.population || 1;
      return { state, total, rate: (total / pop) * 100000 };
    });

    const maxRate = Math.max(...withRate.map((d) => d.rate), 1);
    return { data: withRate, maxRate };
  }, [selectedYear, selectedCategory]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="group bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/5 dark:hover:shadow-orange-500/10"
    >
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Crime Rate Map</h3>
      <p className="text-xs text-gray-400 mb-4">Crime rate per 100,000 population by state</p>

      <div className="flex justify-center">
        <svg viewBox="90 0 320 420" className="w-full max-w-[400px] h-auto" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}>
          {stateData.data.map(({ state, rate }) => {
            const path = STATE_PATHS[state];
            if (!path) return null;
            return (
              <path
                key={state}
                d={path}
                fill={getColor(rate, stateData.maxRate)}
                stroke="rgba(255,255,255,0.6)"
                strokeWidth={1.5}
                className="transition-colors duration-300 cursor-pointer hover:stroke-orange-400 hover:stroke-2"
                onMouseEnter={(e) => {
                  setTooltip({ state, rate: rate.toFixed(1) });
                  const rect = (e.target as SVGElement).getBoundingClientRect();
                }}
                onMouseLeave={() => setTooltip(null)}
              />
            );
          })}
          {stateData.data.filter((d) => !STATE_PATHS[d.state]).map(({ state, rate }) => null)}
        </svg>
      </div>

      <div className="flex items-center justify-center gap-2 mt-3 text-xs text-gray-400">
        <span>Low</span>
        {PALETTE.map((c, i) => (
          <div key={i} className="w-5 h-2 rounded" style={{ backgroundColor: c }} />
        ))}
        <span>High</span>
      </div>

      {tooltip && (
        <div className="text-center mt-2 text-sm text-gray-900 dark:text-white font-medium">
          {tooltip.state}: <span className="text-orange-500 font-mono">{tooltip.rate}</span> per 100k
        </div>
      )}
    </motion.div>
  );
}
