import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Layers, 
  Database, 
  Cpu, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight,
  Search,
  Zap,
  Eye,
  FileText
} from 'lucide-react';

export const ShowcasePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'pipeline' | 'database' | 'architecture'>('overview');

  const dbModels = [
    { name: 'User', fields: 'id, email, password_hash, company, plan, created_at' },
    { name: 'Website', fields: 'id, user_id, domain, url, created_at, last_scanned_at' },
    { name: 'Scan', fields: 'id, website_id, overall_score, seo_score, performance_score, accessibility_score, content_score, technical_score, best_practices_score, created_at' },
    { name: 'Page', fields: 'id, scan_id, url, status_code, load_time_ms, page_size_kb' },
    { name: 'SEOIssue', fields: 'id, scan_id, category, severity, issue_type, title, description, recommendation' },
    { name: 'PerformanceMetrics', fields: 'id, scan_id, ttfb_ms, fcp_ms, lcp_ms, cls, tti_ms, total_request_count, js_size_kb, css_size_kb, image_size_kb' },
    { name: 'AccessibilityIssues', fields: 'id, scan_id, element, selector, issue_type, wcag_level, recommendation' },
    { name: 'ContentReport', fields: 'id, scan_id, readability_score, word_count, keyword_density, cta_clarity_score, ai_critique' },
    { name: 'Recommendation', fields: 'id, scan_id, priority, problem, why_it_matters, how_to_fix, expected_impact' },
    { name: 'Competitor', fields: 'id, website_id, competitor_url, overall_score, seo_score, performance_score' },
    { name: 'ScanHistory', fields: 'id, website_id, scan_date, score, issues_count, resolved_count' }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      
      {/* HERO BANNER */}
      <div className="moss-card p-8 sm:p-12 border border-emerald-500/30 text-center space-y-4 relative overflow-hidden bg-gradient-to-b from-moss-900 to-[#050806] shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#050806] border border-neon-cyan/30 text-neon-cyan text-xs font-mono">
          <Layers className="w-3.5 h-3.5 text-neon-cyan" />
          <span>Executive Behance / Dribbble Portfolio Presentation</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          SiteSense AI — <span className="gradient-text-neon">Architecture & System Design</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed font-sans">
          Commercial B2B SaaS website auditing case study detailing problem statement, audit pipeline, 11 PostgreSQL ORM database models, and Netlify deployment setup.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3 font-mono">
          <Link
            to="/report"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-neon-mint via-neon-emerald to-neon-cyan text-moss-950 font-extrabold text-xs shadow-lg shadow-neon-mint/25 flex items-center gap-1.5"
          >
            Launch Audit Workspace <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* SHOWCASE TABS */}
      <div className="flex items-center justify-center gap-2 border-b border-moss-800 pb-2 overflow-x-auto">
        {[
          { key: 'overview', label: 'Problem & Solution' },
          { key: 'pipeline', label: '6-Step Audit Pipeline' },
          { key: 'database', label: '11 Database Models (ERD)' },
          { key: 'architecture', label: 'Tech Stack & Netlify' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
              activeTab === tab.key
                ? 'bg-gradient-to-r from-neon-mint to-neon-emerald text-moss-950 shadow-lg shadow-neon-mint/20'
                : 'text-slate-400 hover:text-white hover:bg-moss-900/60'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="moss-card p-6 border border-rose-500/20 space-y-3 bg-[#0a0f0c]">
            <h3 className="text-base font-extrabold text-rose-400 font-mono flex items-center gap-2">
              The B2B Problem
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Traditional website audit tools (Google PageSpeed, SEMrush, Lighthouse) output fragmented reports filled with raw technical jargon that marketing managers cannot easily action or explain to executive leadership.
            </p>
            <ul className="text-xs text-slate-400 space-y-1.5 list-disc pl-4 font-sans">
              <li>No human-readable priority roadmap connecting SEO errors to business impact.</li>
              <li>Accessibility barrier warnings lack WCAG level descriptions.</li>
              <li>Competitor benchmarking requires separate expensive subscriptions.</li>
            </ul>
          </div>

          <div className="moss-card p-6 border border-neon-mint/20 space-y-3 bg-[#0a0f0c]">
            <h3 className="text-base font-extrabold text-neon-mint font-mono flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-neon-mint" />
              The SiteSense AI Solution
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              SiteSense AI unifies Technical SEO, Core Web Vitals, WCAG Accessibility, Content Clarity, and Competitor Benchmarking into a single executive dashboard with an AI-generated priority roadmap.
            </p>
            <ul className="text-xs text-slate-300 space-y-1.5 list-disc pl-4 font-sans">
              <li>6 Category health scores (SEO, Speed, Accessibility, Content, Technical, Best Practices).</li>
              <li>Actionable Critical/High/Medium/Low priority fixes with Problem, Why, How, & Impact.</li>
              <li>Printable PDF report export and shareable links.</li>
            </ul>
          </div>
        </div>
      )}

      {/* TAB 2: PIPELINE */}
      {activeTab === 'pipeline' && (
        <div className="moss-card p-8 border border-emerald-500/20 space-y-6 bg-[#0a0f0c]">
          <h3 className="text-lg font-extrabold text-white font-mono flex items-center gap-2">
            <Cpu className="w-5 h-5 text-neon-mint" />
            6-Step Automated Website Audit Pipeline
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-4 rounded-xl bg-[#050806] border border-moss-700 space-y-2">
              <span className="text-neon-mint font-bold block">1. Domain Validation</span>
              <p className="text-[11px] text-slate-400 font-sans">Normalizes URL format, resolves DNS & checks SSL security status.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#050806] border border-moss-700 space-y-2">
              <span className="text-neon-cyan font-bold block">2. Asset Fetching</span>
              <p className="text-[11px] text-slate-400 font-sans">Fetches HTML markup, JS bundles, CSS sheets & image headers.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#050806] border border-moss-700 space-y-2">
              <span className="text-neon-mint font-bold block">3. Metadata Parsing</span>
              <p className="text-[11px] text-slate-400 font-sans">Inspects title tag, meta description, canonical links, robots, & OG tags.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#050806] border border-moss-700 space-y-2">
              <span className="text-neon-cyan font-bold block">4. Core Web Vitals</span>
              <p className="text-[11px] text-slate-400 font-sans">Calculates TTFB, FCP, LCP, CLS, & payload size distributions.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#050806] border border-moss-700 space-y-2">
              <span className="text-neon-mint font-bold block">5. WCAG Audit</span>
              <p className="text-[11px] text-slate-400 font-sans">Evaluates screen reader alt tags, heading hierarchy & ARIA attributes.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#050806] border border-moss-700 space-y-2">
              <span className="text-neon-cyan font-bold block">6. AI Synthesis</span>
              <p className="text-[11px] text-slate-400 font-sans">Generates executive summary, readability critique & priority roadmap.</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: DATABASE MODELS */}
      {activeTab === 'database' && (
        <div className="moss-card p-8 border border-emerald-500/20 space-y-6 bg-[#0a0f0c]">
          <div className="flex items-center justify-between border-b border-moss-800 pb-3">
            <h3 className="text-lg font-extrabold text-white font-mono flex items-center gap-2">
              <Database className="w-5 h-5 text-neon-cyan" />
              11 PostgreSQL SQLAlchemy ORM Schema Models
            </h3>
            <span className="text-xs font-mono text-neon-cyan font-bold">Relational Database Schema</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 font-mono">
            {dbModels.map((m, i) => (
              <div key={i} className="bg-[#050806] p-4 rounded-xl border border-moss-800 space-y-1.5">
                <span className="text-xs font-extrabold text-neon-mint block">{m.name}</span>
                <p className="text-[10px] text-slate-400 leading-relaxed font-sans">{m.fields}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: ARCHITECTURE */}
      {activeTab === 'architecture' && (
        <div className="moss-card p-8 border border-emerald-500/20 space-y-6 bg-[#0a0f0c]">
          <h3 className="text-lg font-extrabold text-white font-mono flex items-center gap-2">
            <Cpu className="w-5 h-5 text-neon-mint" />
            Technology Stack & Netlify Readiness
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center font-mono">
            <div className="bg-[#050806] p-4 rounded-xl border border-moss-700">
              <span className="text-xs font-bold text-white block">React 18 + Vite</span>
              <span className="text-[10px] text-slate-500">TypeScript Frontend</span>
            </div>
            <div className="bg-[#050806] p-4 rounded-xl border border-moss-700">
              <span className="text-xs font-bold text-white block">Tailwind CSS v4</span>
              <span className="text-[10px] text-slate-500">Midnight Moss Theme</span>
            </div>
            <div className="bg-[#050806] p-4 rounded-xl border border-moss-700">
              <span className="text-xs font-bold text-white block">FastAPI</span>
              <span className="text-[10px] text-slate-500">Python REST Backend</span>
            </div>
            <div className="bg-[#050806] p-4 rounded-xl border border-moss-700">
              <span className="text-xs font-bold text-white block">Netlify Deploy</span>
              <span className="text-[10px] text-slate-500">SPA Redirect Rules</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
