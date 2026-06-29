'use client';

import { Download } from 'lucide-react';
import { STATES_DATA, STATE_YEAR } from '@/data/crimes';

export default function DataExport() {
  const handleExport = () => {
    const headers = ['State', 'Year', 'Total Crimes', 'Population', 'Literacy Rate', 'Crime Rate (per 100k)'];
    const rows = STATE_YEAR.map((entry) => {
      const info = STATES_DATA[entry.state];
      const pop = info?.population || 0;
      const rate = pop > 0 ? ((entry.total / pop) * 100000).toFixed(1) : '0';
      return [entry.state, entry.year, entry.total, pop, info?.literacy || 0, rate];
    });

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'india-crime-data.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={handleExport}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20"
    >
      <Download className="w-4 h-4" />
      Export CSV
    </button>
  );
}
