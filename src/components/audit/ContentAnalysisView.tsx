import React from 'react';
import { FileText, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import type { ContentAnalysis } from '../../types';

export const ContentAnalysisView: React.FC<{ content: ContentAnalysis }> = ({ content }) => {
  return (
    <div className="moss-card p-6 border border-emerald-500/20 space-y-6 bg-[#0a0f0c]">
      
      {/* CONTENT ANALYSIS HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-moss-800 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-neon-mint/10 text-neon-mint border border-neon-mint/30">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white">AI Content Quality & Conversion Audit</h3>
            <p className="text-xs text-slate-400 font-mono">Evaluates content structure, keyword density, and CTA clarity</p>
          </div>
        </div>

        <span className="text-xs font-mono font-extrabold px-3 py-1.5 rounded-xl bg-neon-mint/10 text-neon-mint border border-neon-mint/30">
          Content Score: {content.score}/100
        </span>
      </div>

      {/* AI CRITIQUE SUMMARY BOX */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-moss-900 via-moss-850 to-moss-900 border border-neon-mint/30 space-y-2 relative overflow-hidden shadow-lg">
        <div className="flex items-center gap-2 text-xs font-extrabold text-neon-mint font-mono uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-neon-mint animate-pulse" />
          <span>AI Human-Readable Critique</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans font-medium">
          "{content.aiCritiqueSummary}"
        </p>
      </div>

      {/* METRICS GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-center">
        
        <div className="p-4 rounded-xl bg-[#050806] border border-moss-700 space-y-1">
          <span className="text-slate-400 block text-[10px]">Readability (Flesch-Kincaid)</span>
          <span className="text-neon-mint font-extrabold text-lg">{content.readabilityScore}/100</span>
          <span className="text-[9px] text-slate-500 block">Easy to Read</span>
        </div>

        <div className="p-4 rounded-xl bg-[#050806] border border-moss-700 space-y-1">
          <span className="text-slate-400 block text-[10px]">Structure Grade</span>
          <span className="text-neon-cyan font-extrabold text-lg">Grade {content.contentStructureGrade}</span>
          <span className="text-[9px] text-slate-500 block">Heading Order</span>
        </div>

        <div className="p-4 rounded-xl bg-[#050806] border border-moss-700 space-y-1">
          <span className="text-slate-400 block text-[10px]">CTA Clarity Score</span>
          <span className="text-amber-400 font-extrabold text-lg">{content.ctaEffectivenessScore}/100</span>
          <span className="text-[9px] text-amber-400 block font-sans">Action Needed</span>
        </div>

        <div className="p-4 rounded-xl bg-[#050806] border border-moss-700 space-y-1">
          <span className="text-slate-400 block text-[10px]">Total Word Count</span>
          <span className="text-white font-extrabold text-lg">{content.wordCount} words</span>
          <span className="text-[9px] text-slate-500 block">Homepage Copy</span>
        </div>

      </div>

      {/* TOP KEYWORDS DENSITY TABLE */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">Top Focus Keywords & Density</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead>
              <tr className="border-b border-moss-800 text-[10px] text-slate-400 uppercase">
                <th className="py-2.5 px-3">Keyword / Phrase</th>
                <th className="py-2.5 px-3">Occurrences</th>
                <th className="py-2.5 px-3">Density %</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-moss-900">
              {content.topKeywords.map((kw, i) => (
                <tr key={i} className="hover:bg-moss-900/50 transition-colors">
                  <td className="py-2.5 px-3 font-bold text-white">#{kw.keyword}</td>
                  <td className="py-2.5 px-3 text-slate-300">{kw.count} times</td>
                  <td className="py-2.5 px-3 text-neon-mint font-extrabold">{kw.densityPercent}%</td>
                  <td className="py-2.5 px-3">
                    <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                      Optimal (1-4%)
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
