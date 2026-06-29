'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis } from 'recharts';
import { STATES_DATA } from '@/data/crimes';
import { useTheme } from '@/hooks/useTheme';
import { useYear } from '@/hooks/useYear';
import { useCategory } from '@/hooks/useCategory';
import { getStateTotals } from '@/data/filters';

const tooltipStyle = { background: 'rgba(0,0,0,0.85)', border: 'none', borderRadius: 12, color: '#fff', fontSize: '13px' };

const PALETTE = ['#f97316','#8b5cf6','#06b6d4','#10b981','#ef4444','#f59e0b','#3b82f6','#ec4899','#14b8a6','#84cc16','#d946ef','#0ea5e9','#a855f7','#22c55e','#eab308','#6366f1','#f472b6','#2dd4bf','#fb923c','#a3e635'];

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-black/85 backdrop-blur-sm border-none rounded-xl px-4 py-3 text-white text-sm shadow-lg">
      <p className="font-semibold text-orange-400">{d.state}</p>
      <p>Literacy: <span className="font-mono">{d.literacy}%</span></p>
      <p>Crime Rate: <span className="font-mono">{d.crimeRate}/100k</span></p>
    </div>
  );
};

export default function Correlation() {
  const { theme } = useTheme();
  const { selectedYear } = useYear();
  const { selectedCategory } = useCategory();
  const isDark = theme === 'dark';
  const textColor = isDark ? '#e5e7eb' : '#374151';
  const gridColor = isDark ? '#374151' : '#e5e7eb';
  const stateTotals = useMemo(() => getStateTotals(selectedYear, selectedCategory), [selectedYear, selectedCategory]);

  const data = useMemo(() => {
    return Object.entries(STATES_DATA).map(([state, info]) => ({
      state,
      literacy: info.literacy,
      crimeRate: +(((stateTotals[state] || 0) / info.population) * 100000).toFixed(1),
    }));
  }, [stateTotals]);

  const avgLiteracy = data.reduce((s, d) => s + d.literacy, 0) / data.length;
  const avgCrimeRate = data.reduce((s, d) => s + d.crimeRate, 0) / data.length;

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.5, ease: 'easeOut' }}
      className="group bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/5 dark:hover:shadow-orange-500/10">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Literacy Rate vs Crime Rate</h3>
        <div className="flex gap-4 text-xs text-gray-500 dark:text-gray-400">
          <span>Avg Literacy: <span className="font-mono text-orange-500">{avgLiteracy.toFixed(1)}%</span></span>
          <span>Avg Crime Rate: <span className="font-mono text-orange-500">{avgCrimeRate.toFixed(1)}</span></span>
        </div>
      </div>
      <div className="h-[300px] sm:h-[400px] lg:h-[500px]">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 15, right: 15, bottom: 15, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis type="number" dataKey="literacy" name="Literacy Rate" unit="%" stroke={textColor} tick={{ fill: textColor, fontSize: 10 }} domain={[30, 60]} />
            <YAxis type="number" dataKey="crimeRate" name="Crime Rate" stroke={textColor} tick={{ fill: textColor, fontSize: 10 }} width={50} />
            <ZAxis range={[100, 100]} />
            <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3', stroke: gridColor }} />
            <Scatter data={data} shape={(props: any) => {
              const { cx, cy, index } = props;
              return <circle cx={cx} cy={cy} r={6} fill={PALETTE[index % PALETTE.length]} stroke={isDark ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.8)'} strokeWidth={1.5} style={{ cursor: 'pointer' }} />;
            }} />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-3">Each dot represents a state. Hover to see details.</p>
    </motion.div>
  );
}
