import React from 'react';
import { Sparkles, AlertCircle, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { AIRoadmapItem } from '../../types';

export const AIRoadmapView: React.FC<{ items: AIRoadmapItem[] }> = ({ items }) => {
  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return 'bg-rose-500/20 text-rose-400 border-rose-500/40';
      case 'High':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/40';
      case 'Medium':
        return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="moss-card p-6 border border-emerald-500/20 space-y-6 bg-[#0a0f0c]">
      
      {/* ROADMAP HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-moss-800 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-neon-mint/10 text-neon-mint border border-neon-mint/30">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white">AI-Generated Actionable Improvement Roadmap</h3>
            <p className="text-xs text-slate-400 font-mono">Prioritized step-by-step fix guide to maximize site conversions & organic traffic</p>
          </div>
        </div>

        <span className="text-xs font-mono font-extrabold px-3 py-1.5 rounded-xl bg-neon-mint/10 text-neon-mint border border-neon-mint/30">
          {items.length} Action Items
        </span>
      </div>

      {/* ROADMAP CARDS */}
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="p-5 rounded-2xl bg-[#050806] border border-moss-700 hover:border-neon-mint/40 transition-all space-y-3 shadow-md"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-neon-mint/10 text-neon-mint font-mono font-extrabold text-xs flex items-center justify-center border border-neon-mint/30">
                  {idx + 1}
                </span>

                <span className={`text-[10px] font-mono font-extrabold px-2.5 py-0.5 rounded border uppercase ${getPriorityStyle(item.priority)}`}>
                  {item.priority} Priority
                </span>

                <span className="text-[10px] font-mono font-bold text-neon-cyan px-2 py-0.5 rounded bg-neon-cyan/10 border border-neon-cyan/20">
                  {item.category}
                </span>
              </div>

              <span className="text-xs font-mono font-bold text-neon-mint flex items-center gap-1">
                <ArrowUpRight className="w-3.5 h-3.5" />
                Impact: {item.expectedImpact}
              </span>
            </div>

            <h4 className="text-sm font-bold text-white leading-snug">{item.problem}</h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs">
              <div className="p-3 rounded-xl bg-moss-900/60 border border-moss-800 space-y-1 font-sans">
                <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider block">Why It Matters:</span>
                <p className="text-slate-300 leading-relaxed">{item.whyItMatters}</p>
              </div>

              <div className="p-3 rounded-xl bg-moss-900/60 border border-moss-800 space-y-1 font-sans">
                <span className="text-[10px] font-mono font-bold text-neon-mint uppercase tracking-wider block">How to Fix It:</span>
                <p className="text-slate-300 leading-relaxed">{item.howToFix}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
