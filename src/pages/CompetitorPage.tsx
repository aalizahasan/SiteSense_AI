import React from 'react';
import { Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CompetitorView } from '../components/audit/CompetitorView';

export const CompetitorPage: React.FC = () => {
  const { activeReport } = useApp();

  return (
    <div className="space-y-8 pb-20">
      <div className="moss-card p-6 border border-emerald-500/20 bg-[#0a0f0c] space-y-2">
        <div className="flex items-center gap-2 font-mono text-xs text-neon-mint">
          <Users className="w-4 h-4" />
          <span>BENCHMARKING WORKSPACE</span>
        </div>
        <h1 className="text-2xl font-extrabold text-white">Competitor Metric Benchmarking</h1>
        <p className="text-xs text-slate-400 font-sans max-w-2xl">
          Side-by-side metric comparison of {activeReport.domain} against key industry competitors.
        </p>
      </div>

      <CompetitorView competitors={activeReport.competitors} myDomain={activeReport.domain} myScore={activeReport.overallScore} />
    </div>
  );
};
