import React from 'react';
import { ShieldCheck, Zap, Search, Eye, FileText, Cpu, CheckCircle2 } from 'lucide-react';
import type { ScanReport } from '../../types';

export const ScoreGauge: React.FC<{ report: ScanReport }> = ({ report }) => {
  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-neon-mint border-neon-mint/40 bg-neon-mint/10';
    if (score >= 70) return 'text-amber-400 border-amber-500/40 bg-amber-500/10';
    return 'text-rose-400 border-rose-500/40 bg-rose-500/10';
  };

  const categories = [
    { title: 'SEO Health', score: report.seoScore, icon: Search, desc: 'Meta tags, sitemap, indexing' },
    { title: 'Performance', score: report.performanceScore, icon: Zap, desc: 'Page speed & Core Web Vitals' },
    { title: 'Accessibility', score: report.accessibilityScore, icon: Eye, desc: 'WCAG compliance & contrast' },
    { title: 'Content Quality', score: report.contentScore, icon: FileText, desc: 'Readability & CTA clarity' },
    { title: 'Technical Health', score: report.technicalScore, icon: Cpu, desc: 'Security, HTTPS & scripts' },
    { title: 'Best Practices', score: report.bestPracticesScore, icon: CheckCircle2, desc: 'Modern web standards' },
  ];

  return (
    <div className="space-y-6">
      
      {/* OVERALL HEALTH SCORE BANNER */}
      <div className="moss-card p-6 sm:p-8 border border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-6 bg-[#0a0f0c] shadow-2xl relative overflow-hidden">
        <div className="space-y-2 text-center md:text-left max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-mint/10 border border-neon-mint/30 text-neon-mint text-xs font-mono font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Audit Complete • {report.domain}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Overall Health Score: <span className="gradient-text-neon">{report.overallScore}/100</span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {report.aiExecutiveSummary}
          </p>
        </div>

        {/* RADIAL SCORE DISPLAY */}
        <div className="relative w-36 h-36 rounded-full border-4 border-emerald-500/30 bg-[#050806] flex items-center justify-center shrink-0 shadow-lg shadow-neon-mint/20">
          <div className="text-center font-mono space-y-0.5">
            <span className="text-4xl font-extrabold text-neon-mint">{report.overallScore}</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-sans">Grade A-</span>
          </div>
        </div>
      </div>

      {/* 6 CATEGORY CARDS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          const colorClass = getScoreColor(cat.score);
          return (
            <div
              key={idx}
              className="moss-card p-5 border border-moss-700 bg-[#0a0f0c] space-y-3 hover:border-neon-mint/40 transition-all shadow-md group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-moss-900 border border-moss-700 text-neon-mint group-hover:scale-105 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-bold text-white font-mono">{cat.title}</span>
                </div>

                <span className={`text-sm font-extrabold font-mono px-2.5 py-1 rounded-lg border ${colorClass}`}>
                  {cat.score}
                </span>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{cat.desc}</p>

              {/* PROGRESS BAR */}
              <div className="space-y-1 pt-1">
                <div className="w-full bg-[#050806] rounded-full h-2 overflow-hidden border border-moss-800">
                  <div
                    className="bg-gradient-to-r from-neon-mint to-neon-cyan h-2 rounded-full transition-all duration-500"
                    style={{ width: `${cat.score}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
