import React from 'react';
import { ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050806] border-t border-emerald-500/20 py-8 relative overflow-hidden text-slate-400 text-xs font-sans">
      
      {/* Topography Lighting Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-gradient-to-t from-neon-mint/10 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
        
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-neon-mint" />
          <span className="font-extrabold text-white font-mono">SiteSense AI Platform</span>
          <span className="text-[10px] text-slate-500 font-mono">v1.0 Commercial SaaS</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-neon-mint" /> Real-time Audit Scanner</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-neon-cyan" /> Core Web Vitals Engine</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-neon-emerald" /> AI Priority Roadmap</span>
        </div>

        <div className="text-[11px] font-mono text-slate-500">
          Ready for Netlify • Zero Exposition Secrets
        </div>

      </div>
    </footer>
  );
};
