import React from 'react';
import { Bookmark, TrendingUp, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useApp } from '../../context/AppContext';
import type { WebsiteMonitoring, HistoricalScan } from '../../types';

export const MonitoringView: React.FC<{ sites: WebsiteMonitoring[]; history: HistoricalScan[] }> = ({
  sites,
  history
}) => {
  const { runAudit } = useApp();

  return (
    <div className="moss-card p-6 border border-emerald-500/20 space-y-6 bg-[#0a0f0c]">
      
      {/* MONITORING HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-moss-800 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-neon-mint/10 text-neon-mint border border-neon-mint/30">
            <Bookmark className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white">Continuous Website Health Monitoring</h3>
            <p className="text-xs text-slate-400 font-mono">Track score changes (+/- pts), newly discovered issues, and historical trends</p>
          </div>
        </div>

        <span className="text-xs font-mono font-extrabold px-3 py-1.5 rounded-xl bg-neon-mint/10 text-neon-mint border border-neon-mint/30">
          {sites.length} Websites Monitored
        </span>
      </div>

      {/* HISTORICAL SCORE TREND LINE CHART */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">Historical Health Score Progression</h4>
        <div className="h-56 w-full p-2 rounded-2xl bg-[#050806] border border-moss-700">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={history}>
              <CartesianGrid strokeDasharray="3 3" stroke="#18241f" />
              <XAxis dataKey="scanDate" stroke="#94a3b8" tick={{ fontSize: 11 }} />
              <YAxis domain={[50, 100]} stroke="#94a3b8" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ backgroundColor: '#050806', borderColor: '#23342d', borderRadius: '8px', fontSize: '12px' }} />
              <Line type="monotone" dataKey="overallScore" stroke="#00ff87" strokeWidth={3} dot={{ r: 4, fill: '#00ff87' }} name="Overall Score" />
              <Line type="monotone" dataKey="seoScore" stroke="#06b6d4" strokeWidth={2} dot={{ r: 3 }} name="SEO Score" />
              <Line type="monotone" dataKey="performanceScore" stroke="#eab308" strokeWidth={2} dot={{ r: 3 }} name="Performance Score" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SAVED MONITORED WEBSITES LIST */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">Monitored Domains</h4>
        
        <div className="space-y-3 font-mono">
          {sites.map((site) => (
            <div
              key={site.id}
              className="p-4 rounded-xl bg-[#050806] border border-moss-700 hover:border-neon-mint/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">{site.domain}</span>
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                    site.status === 'Healthy' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300'
                  }`}>
                    ● {site.status}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-sans">Last scan: {site.lastScannedAt}</p>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <span className="text-lg font-extrabold text-white">{site.currentScore}/100</span>
                  <span className="text-[10px] text-neon-mint block font-bold">
                    {site.scoreChange >= 0 ? `+${site.scoreChange}` : site.scoreChange} pts delta
                  </span>
                </div>

                <button
                  onClick={() => runAudit(site.url)}
                  className="px-3.5 py-2 rounded-xl bg-neon-mint/10 hover:bg-neon-mint/20 border border-neon-mint/30 text-neon-mint font-bold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Re-Scan</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
