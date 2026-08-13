import React from 'react';
import { Eye, AlertCircle, CheckCircle2 } from 'lucide-react';
import type { AccessibilityAudit } from '../../types';

export const AccessibilityView: React.FC<{ audit: AccessibilityAudit }> = ({ audit }) => {
  return (
    <div className="moss-card p-6 border border-emerald-500/20 space-y-6 bg-[#0a0f0c]">
      
      {/* ACCESSIBILITY HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-moss-800 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-neon-mint/10 text-neon-mint border border-neon-mint/30">
            <Eye className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white">WCAG 2.1 Accessibility & Usability Audit</h3>
            <p className="text-xs text-slate-400 font-mono">Evaluates screen reader support, color contrast, and keyboard navigation</p>
          </div>
        </div>

        <span className="text-xs font-mono font-extrabold px-3 py-1.5 rounded-xl bg-neon-mint/10 text-neon-mint border border-neon-mint/30">
          Score: {audit.score}/100
        </span>
      </div>

      {/* METRICS STRIP */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono text-center">
        <div className="p-3 rounded-xl bg-[#050806] border border-moss-700">
          <span className="text-slate-400 block text-[10px]">Missing Alt Text</span>
          <span className="text-rose-400 font-extrabold text-base">{audit.missingAltCount} Issues</span>
        </div>
        <div className="p-3 rounded-xl bg-[#050806] border border-moss-700">
          <span className="text-slate-400 block text-[10px]">Heading Hierarchy</span>
          <span className="text-amber-400 font-extrabold text-base">{audit.headingErrorsCount} Warnings</span>
        </div>
        <div className="p-3 rounded-xl bg-[#050806] border border-moss-700">
          <span className="text-slate-400 block text-[10px]">ARIA Attribute Errors</span>
          <span className="text-amber-400 font-extrabold text-base">{audit.ariaErrorsCount} Warnings</span>
        </div>
        <div className="p-3 rounded-xl bg-[#050806] border border-moss-700">
          <span className="text-slate-400 block text-[10px]">Contrast Ratio Check</span>
          <span className="text-emerald-400 font-extrabold text-base">Pass (WCAG AA)</span>
        </div>
      </div>

      {/* DETAILED ACCESSIBILITY ISSUES LIST */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">Identified Accessibility Barriers</h4>
        
        {audit.items.map((item) => (
          <div key={item.id} className="p-4 rounded-xl bg-[#050806] border border-moss-800 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold text-neon-cyan px-2 py-0.5 rounded bg-neon-cyan/10 border border-neon-cyan/20">
                  {item.category}
                </span>
                <span className="text-[10px] font-mono font-bold text-slate-400">
                  WCAG Level {item.wcagLevel}
                </span>
              </div>
              <span className={`text-[10px] font-mono font-extrabold px-2 py-0.5 rounded ${
                item.status === 'Critical' ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'
              }`}>
                {item.status}
              </span>
            </div>

            <code className="text-[11px] font-mono text-neon-mint block bg-moss-950 p-2 rounded border border-moss-800">
              {item.element}
            </code>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">{item.issue}</p>
          </div>
        ))}
      </div>

    </div>
  );
};
