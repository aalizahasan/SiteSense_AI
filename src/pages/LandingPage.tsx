import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Search, 
  Sparkles, 
  Zap, 
  Eye, 
  FileText, 
  Bookmark, 
  CheckCircle2, 
  ArrowRight, 
  Globe, 
  BarChart3,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { demoReportLumina } from '../mock/demoSites';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { runAudit, demoSitesList, loadDemoSite } = useApp();
  const [urlInput, setUrlInput] = useState('https://store.luminafashion.com');

  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    runAudit(urlInput.trim());
    navigate('/report');
  };

  return (
    <div className="space-y-24 pb-20">
      
      {/* HERO SECTION */}
      <section className="relative pt-12 lg:pt-20 text-center space-y-8 overflow-hidden">
        
        {/* Organic Green Topography Background Lighting */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[500px] bg-gradient-to-tr from-neon-mint/15 via-neon-emerald/10 to-neon-cyan/5 blur-[160px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-moss-900 border border-neon-mint/30 text-neon-mint text-xs font-semibold shadow-lg shadow-neon-mint/10 font-mono">
            <span className="w-2 h-2 rounded-full bg-neon-mint animate-pulse" />
            <span>AI-Powered Website Auditing & Monitoring Engine</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.08]">
            Understand What's Holding <br />
            <span className="gradient-text-neon">Your Website Back.</span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-sans">
            Enter any URL to generate an instant health report covering Performance, SEO, Accessibility, Content Clarity, Technical Health, and actionable AI recommendations.
          </p>

          {/* HIGH-IMPACT URL SCANNER INPUT BAR */}
          <form onSubmit={handleScanSubmit} className="max-w-2xl mx-auto pt-2">
            <div className="moss-card p-2.5 border border-neon-mint/40 rounded-2xl flex flex-col sm:flex-row items-center gap-2 shadow-2xl bg-moss-950/95">
              <div className="relative flex-1 w-full flex items-center">
                <Globe className="w-5 h-5 text-neon-mint ml-3 shrink-0" />
                <input
                  type="text"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="Enter your website URL e.g. https://example.com..."
                  className="w-full bg-transparent border-none text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none font-mono px-3 py-2"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-neon-mint via-neon-emerald to-neon-cyan hover:from-neon-lime hover:to-neon-mint text-moss-950 font-extrabold text-xs sm:text-sm shadow-xl shadow-neon-mint/30 flex items-center justify-center gap-2 shrink-0 transition-all hover:scale-105"
              >
                <Search className="w-4 h-4" />
                <span>Analyze Website</span>
              </button>
            </div>
          </form>

          {/* PRE-SCANNED DEMO SITE QUICK SELECTOR CHIPS */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs font-mono">
            <span className="text-slate-400 font-bold uppercase tracking-wider">Try Demo Web Sites:</span>
            {demoSitesList.map((demo) => (
              <button
                key={demo.id}
                onClick={() => {
                  loadDemoSite(demo.id);
                  navigate('/report');
                }}
                className="px-3 py-1.5 rounded-xl bg-moss-900 hover:bg-moss-800 text-neon-mint border border-neon-mint/30 hover:border-neon-mint/60 transition-all flex items-center gap-1.5"
              >
                <span>{demo.name}</span>
                <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded bg-neon-mint/20 text-neon-mint">
                  {demo.overallScore}/100
                </span>
              </button>
            ))}
          </div>

        </div>

        {/* FLOATING INTERACTIVE REPORT PREVIEW CARD RIGHT UNDER HERO */}
        <div className="max-w-5xl mx-auto pt-6 relative z-10 px-4">
          <div className="moss-card p-6 sm:p-8 border border-neon-mint/30 bg-[#0a0f0c] shadow-2xl rounded-3xl space-y-6 text-left relative">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-moss-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-neon-mint/10 text-neon-mint border border-neon-mint/30">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white font-mono">Example Audit Report: Lumina Fashion Store</h3>
                  <p className="text-xs text-slate-400 font-mono">https://store.luminafashion.com • Scanned Just Now</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-2xl font-extrabold text-neon-mint font-mono">78/100</span>
                <Link
                  to="/report"
                  className="px-4 py-2 rounded-xl bg-neon-mint/20 text-neon-mint hover:bg-neon-mint/30 border border-neon-mint/40 text-xs font-bold font-mono transition-colors"
                >
                  View Full Workspace
                </Link>
              </div>
            </div>

            {/* 4 PREVIEW CATEGORY SCORE CARDS */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
              <div className="p-3.5 rounded-xl bg-[#050806] border border-moss-700 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase block">SEO Audit</span>
                <span className="text-lg font-extrabold text-amber-400">71/100</span>
                <span className="text-[9px] text-amber-400 block font-sans">14 missing alt tags</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#050806] border border-moss-700 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase block">Performance</span>
                <span className="text-lg font-extrabold text-amber-400">72/100</span>
                <span className="text-[9px] text-slate-400 block font-sans">3.4s LCP render</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#050806] border border-moss-700 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase block">Accessibility</span>
                <span className="text-lg font-extrabold text-neon-mint">88/100</span>
                <span className="text-[9px] text-emerald-400 block font-sans">WCAG AA Compliant</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#050806] border border-moss-700 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase block">Content AI</span>
                <span className="text-lg font-extrabold text-amber-400">74/100</span>
                <span className="text-[9px] text-slate-400 block font-sans">Competing CTAs</span>
              </div>
            </div>

          </div>
        </div>

      </section>

      {/* CORE FEATURES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-widest text-neon-mint font-mono">B2B Audit Suite</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Everything Required to Optimize Web Growth</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <div className="moss-card p-6 space-y-3 hover:border-neon-mint/50 transition-all">
            <Search className="w-6 h-6 text-neon-mint" />
            <h4 className="text-base font-bold text-white">Technical SEO Inspector</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Inspect meta title/description lengths, canonical tags, robots.txt, sitemap, Open Graph tags, and broken links.
            </p>
          </div>

          <div className="moss-card p-6 space-y-3 hover:border-neon-cyan/50 transition-all">
            <Zap className="w-6 h-6 text-neon-cyan" />
            <h4 className="text-base font-bold text-white">Core Web Vitals & Speed</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Audit TTFB latency, First Contentful Paint (FCP), Largest Contentful Paint (LCP), Cumulative Layout Shift (CLS), and asset payload sizes.
            </p>
          </div>

          <div className="moss-card p-6 space-y-3 hover:border-emerald-500/50 transition-all">
            <Eye className="w-6 h-6 text-emerald-400" />
            <h4 className="text-base font-bold text-white">WCAG Accessibility Audit</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Identify missing image alt attributes, improper heading hierarchies, contrast barriers, and ARIA accessibility errors.
            </p>
          </div>

          <div className="moss-card p-6 space-y-3 hover:border-neon-mint/50 transition-all">
            <FileText className="w-6 h-6 text-neon-mint" />
            <h4 className="text-base font-bold text-white">AI Content Quality & CTA Critique</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Evaluates Flesch-Kincaid readability, content structure, keyword density, and primary Call-To-Action conversion clarity.
            </p>
          </div>

          <div className="moss-card p-6 space-y-3 hover:border-amber-500/50 transition-all">
            <TrendingUp className="w-6 h-6 text-amber-400" />
            <h4 className="text-base font-bold text-white">Competitor Benchmarking</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Enter competitor URLs to compare metrics side-by-side with Recharts radar and bar chart visualizers.
            </p>
          </div>

          <div className="moss-card p-6 space-y-3 hover:border-neon-cyan/50 transition-all">
            <Bookmark className="w-6 h-6 text-neon-cyan" />
            <h4 className="text-base font-bold text-white">Website Monitoring & Trends</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Save websites for automated monitoring. Track score changes (+/- pts), newly resolved issues, and historical trend lines.
            </p>
          </div>

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="moss-card p-8 sm:p-12 text-center space-y-6 relative overflow-hidden border border-neon-mint/40 bg-gradient-to-b from-moss-900 to-[#050806] shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Ready to Audit Your Website?</h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed font-sans">
            Experience commercial website auditing powered by AI. Pre-loaded with 3 realistic pre-scanned demo websites.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/report"
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-neon-mint via-neon-emerald to-neon-cyan text-moss-950 font-extrabold text-xs shadow-xl shadow-neon-mint/25 flex items-center gap-2 transition-all hover:scale-105 font-mono"
            >
              Explore Audit Workspace <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/showcase"
              className="px-8 py-3.5 rounded-xl bg-moss-900 hover:bg-moss-800 text-neon-cyan border border-neon-cyan/30 font-bold text-xs font-mono"
            >
              View System Architecture
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
