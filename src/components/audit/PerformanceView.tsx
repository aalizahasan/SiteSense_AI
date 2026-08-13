import React from 'react';
import { Zap, Clock, HardDrive, FileCode, Layers } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import type { PerformanceMetrics } from '../../types';

export const PerformanceView: React.FC<{ metrics: PerformanceMetrics }> = ({ metrics }) => {
  const assetData = [
    { name: 'JavaScript Bundle', sizeKb: metrics.jsSizeKb, color: '#00ff87' },
    { name: 'CSS Stylesheets', sizeKb: metrics.cssSizeKb, color: '#22c55e' },
    { name: 'Images & Media', sizeKb: Math.round(metrics.pageSizeMb * 1024 * 0.5), color: '#06b6d4' },
    { name: 'Fonts & HTML', sizeKb: 280, color: '#38bdf8' }
  ];

  return (
    <div className="moss-card p-6 border border-emerald-500/20 space-y-6 bg-[#0a0f0c]">
      
      {/* PERFORMANCE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-moss-800 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-neon-mint/10 text-neon-mint border border-neon-mint/30">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white">Page Speed & Core Web Vitals Performance</h3>
            <p className="text-xs text-slate-400 font-mono">Real-time asset size, latency, and layout stability audit</p>
          </div>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-[#050806] border border-moss-700 text-xs font-mono font-bold text-slate-300">
          Page Size: <span className="text-neon-mint font-extrabold">{metrics.pageSizeMb} MB</span> ({metrics.requestCount} Requests)
        </div>
      </div>

      {/* CORE WEB VITALS GAUGES */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono text-center">
        
        <div className="moss-card p-3 border border-moss-700 bg-[#050806] space-y-1">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">TTFB</span>
          <span className="text-lg font-extrabold text-neon-mint">{metrics.ttfbMs} ms</span>
          <span className="text-[9px] text-emerald-400 block font-sans">Fast Server Response</span>
        </div>

        <div className="moss-card p-3 border border-moss-700 bg-[#050806] space-y-1">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">FCP</span>
          <span className="text-lg font-extrabold text-neon-mint">{metrics.fcpSec} s</span>
          <span className="text-[9px] text-emerald-400 block font-sans">First Paint</span>
        </div>

        <div className="moss-card p-3 border border-moss-700 bg-[#050806] space-y-1">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">LCP</span>
          <span className={`text-lg font-extrabold ${metrics.lcpSec <= 2.5 ? 'text-neon-mint' : 'text-amber-400'}`}>
            {metrics.lcpSec} s
          </span>
          <span className="text-[9px] text-slate-400 block font-sans">Main Content Render</span>
        </div>

        <div className="moss-card p-3 border border-moss-700 bg-[#050806] space-y-1">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">CLS</span>
          <span className="text-lg font-extrabold text-neon-mint">{metrics.cls}</span>
          <span className="text-[9px] text-emerald-400 block font-sans">Visual Stability</span>
        </div>

        <div className="moss-card p-3 border border-moss-700 bg-[#050806] space-y-1">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">TTI</span>
          <span className="text-lg font-extrabold text-cyan-400">{metrics.ttiSec} s</span>
          <span className="text-[9px] text-slate-400 block font-sans">Time to Interactive</span>
        </div>

      </div>

      {/* ASSET BREAKDOWN CHART */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">Resource Payload Breakdown (KB)</h4>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={assetData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#18241f" />
              <XAxis type="number" stroke="#94a3b8" tick={{ fontSize: 11 }} />
              <YAxis dataKey="name" type="category" stroke="#94a3b8" tick={{ fontSize: 11 }} width={140} />
              <Tooltip contentStyle={{ backgroundColor: '#050806', borderColor: '#23342d', borderRadius: '8px', fontSize: '12px' }} />
              <Bar dataKey="sizeKb" fill="#00ff87" radius={[0, 8, 8, 0]} name="Size (KB)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
