import React from 'react';
import { Loader2, ShieldCheck, CheckCircle2, Cpu } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ScanProgressModal: React.FC = () => {
  const { isScanning, scanStep, scanStepLabel } = useApp();

  if (!isScanning) return null;

  const totalSteps = 6;
  const percentage = Math.round((scanStep / totalSteps) * 100);

  const stepsList = [
    'Connecting & Validating Domain Headers',
    'Fetching HTML Markup & Asset Bundles',
    'Parsing Metadata, Headings, Canonical & OG Tags',
    'Calculating Performance & Core Web Vitals',
    'Running Accessibility & Contrast Audit',
    'Generating AI Priority Roadmap & Synthesis'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-[#050806]/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="moss-card p-8 max-w-lg w-full space-y-6 relative border border-neon-mint/30 shadow-2xl bg-[#0a0f0c] text-center">
        
        {/* SCANNING ICON */}
        <div className="w-16 h-16 rounded-2xl bg-neon-mint/10 border border-neon-mint/30 flex items-center justify-center mx-auto text-neon-mint shadow-lg shadow-neon-mint/20">
          <Cpu className="w-8 h-8 animate-pulse" />
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-extrabold text-white flex items-center justify-center gap-2 font-mono">
            <span>Analyzing Website Health...</span>
            <span className="text-xs text-neon-mint font-bold px-2 py-0.5 rounded bg-neon-mint/10 border border-neon-mint/30">
              {percentage}%
            </span>
          </h3>
          <p className="text-xs text-slate-400 font-mono leading-relaxed">{scanStepLabel}</p>
        </div>

        {/* PROGRESS BAR */}
        <div className="w-full bg-[#050806] rounded-full h-3 overflow-hidden border border-moss-700 p-0.5">
          <div
            className="bg-gradient-to-r from-neon-mint via-neon-emerald to-neon-cyan h-full rounded-full transition-all duration-500 shadow-md shadow-neon-mint/30"
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* 6 STEP CHECKLIST */}
        <div className="space-y-2 text-left pt-2 border-t border-moss-800">
          {stepsList.map((stepText, idx) => {
            const stepNum = idx + 1;
            const isDone = stepNum < scanStep;
            const isCurrent = stepNum === scanStep;
            return (
              <div
                key={idx}
                className={`flex items-center gap-2.5 text-xs font-mono transition-colors ${
                  isDone ? 'text-neon-mint font-semibold' :
                  isCurrent ? 'text-white font-bold' :
                  'text-slate-600'
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-neon-mint shrink-0" />
                ) : isCurrent ? (
                  <Loader2 className="w-4 h-4 text-neon-cyan animate-spin shrink-0" />
                ) : (
                  <span className="w-4 h-4 rounded-full border border-slate-700 text-[9px] flex items-center justify-center text-slate-600 shrink-0">
                    {stepNum}
                  </span>
                )}
                <span className="truncate">{stepText}</span>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
