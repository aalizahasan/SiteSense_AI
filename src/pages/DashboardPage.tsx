import React from 'react';
import { Bookmark, TrendingUp, RefreshCw, Plus, Globe, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MonitoringView } from '../components/audit/MonitoringView';

export const DashboardPage: React.FC = () => {
  const { savedWebsites, activeReport } = useApp();

  return (
    <div className="space-y-8 pb-20">
      
      {/* HEADER BANNER */}
      <div className="moss-card p-6 border border-emerald-500/20 bg-[#0a0f0c] space-y-2">
        <div className="flex items-center gap-2 font-mono text-xs text-neon-mint">
          <Bookmark className="w-4 h-4" />
          <span>WEBSITE MONITORING DASHBOARD</span>
        </div>
        <h1 className="text-2xl font-extrabold text-white">Monitored Domains & Historical Audit Progression</h1>
        <p className="text-xs text-slate-400 font-sans max-w-2xl">
          Track continuous site health performance, score change deltas (+/- pts), and newly resolved issues over time.
        </p>
      </div>

      <MonitoringView sites={savedWebsites} history={activeReport.history} />

    </div>
  );
};
