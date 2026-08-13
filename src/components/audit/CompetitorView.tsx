import React, { useState } from 'react';
import { Users, Plus, ShieldCheck, Zap, Search } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import { useApp } from '../../context/AppContext';
import type { CompetitorData } from '../../types';

export const CompetitorView: React.FC<{ competitors: CompetitorData[]; myDomain: string; myScore: number }> = ({
  competitors,
  myDomain,
  myScore
}) => {
  const { addCompetitorToReport } = useApp();
  const [competitorUrlInput, setCompetitorUrlInput] = useState('');

  const handleAddCompetitor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!competitorUrlInput.trim()) return;
    addCompetitorToReport(competitorUrlInput.trim());
    setCompetitorUrlInput('');
  };

  const radarData = [
    { metric: 'Overall Health', Subject: myScore, Competitor1: competitors[0]?.overallScore || 85, Competitor2: competitors[1]?.overallScore || 80 },
    { metric: 'SEO Score', Subject: 82, Competitor1: competitors[0]?.seoScore || 88, Competitor2: competitors[1]?.seoScore || 78 },
    { metric: 'Performance', Subject: 76, Competitor1: competitors[0]?.performanceScore || 82, Competitor2: competitors[1]?.performanceScore || 74 },
    { metric: 'Accessibility', Subject: 88, Competitor1: competitors[0]?.accessibilityScore || 90, Competitor2: competitors[1]?.accessibilityScore || 82 },
    { metric: 'Content Quality', Subject: 74, Competitor1: competitors[0]?.contentScore || 84, Competitor2: competitors[1]?.contentScore || 72 },
  ];

  return (
    <div className="moss-card p-6 border border-emerald-500/20 space-y-6 bg-[#0a0f0c]">
      
      {/* COMPETITOR HEADER & INPUT */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-moss-800 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-neon-mint/10 text-neon-mint border border-neon-mint/30">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white">Competitor Benchmarking & Metric Comparison</h3>
            <p className="text-xs text-slate-400 font-mono">Compare your website scores side-by-side against direct industry competitors</p>
          </div>
        </div>

        {/* INPUT COMPETITOR URL FORM */}
        <form onSubmit={handleAddCompetitor} className="flex items-center gap-2">
          <input
            type="text"
            value={competitorUrlInput}
            onChange={(e) => setCompetitorUrlInput(e.target.value)}
            placeholder="Competitor URL (e.g., everlane.com)..."
            className="bg-[#050806] border border-emerald-500/30 rounded-xl px-3 py-1.5 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-neon-mint"
          />
          <button
            type="submit"
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-neon-mint to-neon-emerald text-moss-950 font-extrabold text-xs shadow-md shadow-neon-mint/20 flex items-center gap-1 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </form>
      </div>

      {/* RADAR OVERLAY CHART & SIDE-BY-SIDE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        
        {/* RADAR CHART */}
        <div className="h-64 w-full p-2 rounded-2xl bg-[#050806] border border-moss-700">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
              <PolarGrid stroke="#18241f" />
              <PolarAngleAxis dataKey="metric" stroke="#94a3b8" tick={{ fontSize: 10 }} />
              <PolarRadiusAxis stroke="#18241f" />
              <Tooltip contentStyle={{ backgroundColor: '#050806', borderColor: '#23342d', borderRadius: '8px', fontSize: '11px' }} />
              <Radar name={myDomain} dataKey="Subject" stroke="#00ff87" fill="#00ff87" fillOpacity={0.3} />
              <Radar name={competitors[0]?.name || 'Competitor'} dataKey="Competitor1" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* COMPARISON CARDS LIST */}
        <div className="space-y-3 font-mono">
          <div className="p-4 rounded-xl bg-neon-mint/10 border border-neon-mint/40 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-neon-mint">★ YOUR WEBSITE: {myDomain}</span>
              <span className="text-sm font-extrabold text-white">{myScore}/100</span>
            </div>
            <p className="text-[10px] text-slate-300 font-sans">Current active audit baseline</p>
          </div>

          {competitors.map((comp) => (
            <div key={comp.id} className="p-4 rounded-xl bg-[#050806] border border-moss-700 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">{comp.name}</span>
                <span className={`text-sm font-extrabold ${comp.overallScore > myScore ? 'text-cyan-400' : 'text-slate-400'}`}>
                  {comp.overallScore}/100
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-[10px] text-slate-400 border-t border-moss-900 pt-2">
                <div>SEO: <strong className="text-white">{comp.seoScore}</strong></div>
                <div>Speed: <strong className="text-white">{comp.performanceScore}</strong></div>
                <div>Load: <strong className="text-white">{comp.loadTimeSec}s</strong></div>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};
