import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ShieldCheck, 
  Search, 
  Sparkles, 
  Layers, 
  BarChart3, 
  Bookmark, 
  Globe
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Header: React.FC = () => {
  const location = useLocation();
  const { runAudit, demoSitesList, selectedDemoId, loadDemoSite } = useApp();
  const [inputUrl, setInputUrl] = useState('');

  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;
    runAudit(inputUrl);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#050806]/90 backdrop-blur-xl border-b border-emerald-500/20 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
      
      {/* LEFT: LOGO & BRAND */}
      <div className="flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-neon-mint via-neon-emerald to-neon-cyan p-[1px] shadow-lg shadow-neon-mint/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#050806] rounded-[11px] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-neon-mint group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-base font-extrabold tracking-tight text-white flex items-center gap-1 font-sans">
              SiteSense <span className="text-[10px] font-mono text-neon-mint px-1.5 py-0.2 rounded bg-neon-mint/10 border border-neon-mint/30">AI</span>
            </span>
            <span className="text-[9px] text-slate-400 font-mono uppercase tracking-wider">Website Audit SaaS</span>
          </div>
        </Link>

        {/* PRE-SCANNED DEMO SITE QUICK SELECTOR PILLS */}
        <div className="hidden lg:flex items-center gap-1.5 pl-4 border-l border-emerald-500/20">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mr-1">Demo Scans:</span>
          {demoSitesList.map((demo) => (
            <button
              key={demo.id}
              onClick={() => loadDemoSite(demo.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all ${
                selectedDemoId === demo.id
                  ? 'bg-neon-mint/20 text-neon-mint border border-neon-mint/40 shadow-sm'
                  : 'bg-moss-900 text-slate-300 hover:text-white border border-moss-700'
              }`}
            >
              {demo.name.split(' ')[0]} ({demo.overallScore})
            </button>
          ))}
        </div>
      </div>

      {/* CENTER: COMPACT URL SCANNER INPUT */}
      <form onSubmit={handleScanSubmit} className="hidden md:flex items-center gap-2 max-w-md w-full mx-4">
        <div className="relative flex-1">
          <Globe className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            placeholder="Enter URL e.g. https://mysite.com..."
            className="w-full bg-[#0a0f0c] border border-emerald-500/30 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-neon-mint transition-colors font-mono"
          />
        </div>
        <button
          type="submit"
          className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-neon-mint to-neon-emerald hover:from-neon-lime hover:to-neon-mint text-moss-950 font-extrabold text-xs shadow-md shadow-neon-mint/20 flex items-center gap-1 shrink-0 transition-all hover:scale-105"
        >
          <Search className="w-3.5 h-3.5" />
          <span>Audit</span>
        </button>
      </form>

      {/* RIGHT: NAVIGATION LINKS */}
      <div className="flex items-center gap-3">
        <Link
          to="/report"
          className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono flex items-center gap-1.5 transition-all ${
            location.pathname === '/report'
              ? 'bg-neon-mint/20 text-neon-mint border border-neon-mint/40'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Audit Workspace</span>
        </Link>

        <Link
          to="/dashboard"
          className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono flex items-center gap-1.5 transition-all ${
            location.pathname === '/dashboard'
              ? 'bg-neon-mint/20 text-neon-mint border border-neon-mint/40'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Monitoring</span>
        </Link>

        <Link
          to="/showcase"
          className="px-3 py-1.5 rounded-xl bg-neon-cyan/10 hover:bg-neon-cyan/20 border border-neon-cyan/30 text-neon-cyan text-xs font-bold flex items-center gap-1.5 transition-colors"
        >
          <Layers className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Showcase</span>
        </Link>
      </div>

    </header>
  );
};
