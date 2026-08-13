import React from 'react';
import { Search, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import type { SEOAudit, SEOItem } from '../../types';

export const SEOAuditView: React.FC<{ audit: SEOAudit }> = ({ audit }) => {
  const items: SEOItem[] = [
    audit.title,
    audit.metaDescription,
    audit.headings,
    audit.canonical,
    audit.robots,
    audit.sitemap,
    audit.imageAlt,
    audit.openGraph,
    audit.structuredData,
    audit.internalLinks
  ];

  return (
    <div className="moss-card p-6 border border-emerald-500/20 space-y-6 bg-[#0a0f0c]">
      
      {/* SEO AUDIT HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-moss-800 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-neon-mint/10 text-neon-mint border border-neon-mint/30">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white">Search Engine Optimization (SEO) Audit</h3>
            <p className="text-xs text-slate-400 font-mono">10 Technical SEO factors inspected for search engine indexing</p>
          </div>
        </div>

        {/* PASSED / WARNING / CRITICAL BADGES */}
        <div className="flex items-center gap-2 font-mono text-xs font-bold">
          <span className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            ✓ {audit.passedCount} Passed
          </span>
          <span className="px-3 py-1 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30">
            ⚠️ {audit.warningCount} Warnings
          </span>
          <span className="px-3 py-1 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/30">
            ✖ {audit.criticalCount} Critical
          </span>
        </div>
      </div>

      {/* METADATA INSPECTOR TABLE */}
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className={`p-4 rounded-xl border transition-all ${
              item.status === 'Passed' ? 'bg-[#050806] border-emerald-500/20' :
              item.status === 'Warning' ? 'bg-amber-950/10 border-amber-500/30' :
              'bg-rose-950/15 border-rose-500/40'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
              <div className="flex items-center gap-2">
                {item.status === 'Passed' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                {item.status === 'Warning' && <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />}
                {item.status === 'Critical' && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}

                <span className="text-xs font-bold text-white font-mono">{item.name}</span>
              </div>

              <span className={`text-[10px] font-mono font-extrabold px-2 py-0.5 rounded ${
                item.status === 'Passed' ? 'bg-emerald-500/20 text-emerald-300' :
                item.status === 'Warning' ? 'bg-amber-500/20 text-amber-300' :
                'bg-rose-500/20 text-rose-300'
              }`}>
                {item.status}
              </span>
            </div>

            <p className="text-xs font-mono text-neon-cyan mt-1">{item.value}</p>
            <p className="text-xs text-slate-300 leading-relaxed mt-1 font-sans">{item.details}</p>

            {item.recommendation && (
              <div className="mt-2.5 p-2.5 rounded-lg bg-[#050806] border border-moss-800 text-xs text-amber-300 space-y-0.5 font-sans">
                <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider block">Recommended Fix:</span>
                <span>{item.recommendation}</span>
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
};
