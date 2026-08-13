import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Search, 
  Zap, 
  Eye, 
  FileText, 
  Sparkles, 
  Users, 
  Bookmark, 
  Printer, 
  BookmarkPlus
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScoreGauge } from '../components/audit/ScoreGauge';
import { SEOAuditView } from '../components/audit/SEOAuditView';
import { PerformanceView } from '../components/audit/PerformanceView';
import { AccessibilityView } from '../components/audit/AccessibilityView';
import { ContentAnalysisView } from '../components/audit/ContentAnalysisView';
import { AIRoadmapView } from '../components/audit/AIRoadmapView';
import { CompetitorView } from '../components/audit/CompetitorView';
import { MonitoringView } from '../components/audit/MonitoringView';
import { ExportReportModal } from '../components/audit/ExportReportModal';

export const AuditReportPage: React.FC = () => {
  const { activeReport, savedWebsites, saveCurrentToMonitoring } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'seo' | 'performance' | 'accessibility' | 'content' | 'roadmap' | 'competitors' | 'monitoring'>('overview');
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveToMonitoring = () => {
    saveCurrentToMonitoring();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  if (!activeReport) return <div className="p-8 text-center text-slate-400 font-mono">No active audit report loaded.</div>;

  return (
    <div className="space-y-6 pb-20">
      
      {/* REPORT WORKSPACE TOP STRIP */}
      <div className="moss-card p-6 border border-emerald-500/25 bg-[#0a0f0c] space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-neon-mint px-2 py-0.5 rounded bg-neon-mint/10 border border-neon-mint/30">
                ACTIVE AUDIT REPORT
              </span>
              <span className="text-[10px] font-mono font-bold text-slate-400">
                Scanned {activeReport.scannedAt}
              </span>
            </div>

            <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
              {activeReport.domain}
              <a
                href={activeReport.url}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-slate-400 hover:text-neon-mint underline font-mono"
              >
                ({activeReport.url})
              </a>
            </h1>
          </div>

          {/* RIGHT ACTION BUTTONS */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handleSaveToMonitoring}
              className="px-3.5 py-2 rounded-xl bg-moss-900 hover:bg-moss-800 text-neon-mint border border-neon-mint/30 text-xs font-bold font-mono flex items-center gap-1.5 transition-colors"
            >
              <BookmarkPlus className="w-4 h-4" />
              <span>{savedSuccess ? 'Saved to Monitoring ✓' : 'Save Site to Monitoring'}</span>
            </button>

            <button
              onClick={() => setIsExportOpen(true)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-neon-mint to-neon-emerald hover:from-neon-lime hover:to-neon-mint text-moss-950 text-xs font-extrabold font-mono flex items-center gap-1.5 shadow-md shadow-neon-mint/20 transition-all hover:scale-105"
            >
              <Printer className="w-4 h-4" />
              <span>Export PDF Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* WORKSPACE NAVIGATION TABS */}
      <div className="flex items-center justify-between border-b border-moss-800 pb-1 overflow-x-auto">
        <div className="flex items-center gap-2">
          {[
            { key: 'overview', label: 'Overview', icon: ShieldCheck },
            { key: 'seo', label: `SEO (${activeReport.seoScore})`, icon: Search },
            { key: 'performance', label: `Performance (${activeReport.performanceScore})`, icon: Zap },
            { key: 'accessibility', label: `Accessibility (${activeReport.accessibilityScore})`, icon: Eye },
            { key: 'content', label: `Content (${activeReport.contentScore})`, icon: FileText },
            { key: 'roadmap', label: `AI Roadmap (${activeReport.roadmap.length})`, icon: Sparkles },
            { key: 'competitors', label: `Competitors (${activeReport.competitors.length})`, icon: Users },
            { key: 'monitoring', label: `Monitoring (${savedWebsites.length})`, icon: Bookmark },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold font-mono flex items-center gap-1.5 transition-all shrink-0 ${
                  active
                    ? 'bg-gradient-to-r from-neon-mint to-neon-emerald text-moss-950 shadow-md shadow-neon-mint/20'
                    : 'text-slate-400 hover:text-white hover:bg-moss-900/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-moss-950' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB CONTENT VIEWS */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <ScoreGauge report={activeReport} />
          <AIRoadmapView items={activeReport.roadmap} />
        </div>
      )}

      {activeTab === 'seo' && (
        <SEOAuditView audit={activeReport.seoAudit} />
      )}

      {activeTab === 'performance' && (
        <PerformanceView metrics={activeReport.performanceMetrics} />
      )}

      {activeTab === 'accessibility' && (
        <AccessibilityView audit={activeReport.accessibilityAudit} />
      )}

      {activeTab === 'content' && (
        <ContentAnalysisView content={activeReport.contentAnalysis} />
      )}

      {activeTab === 'roadmap' && (
        <AIRoadmapView items={activeReport.roadmap} />
      )}

      {activeTab === 'competitors' && (
        <CompetitorView competitors={activeReport.competitors} myDomain={activeReport.domain} myScore={activeReport.overallScore} />
      )}

      {activeTab === 'monitoring' && (
        <MonitoringView sites={savedWebsites} history={activeReport.history} />
      )}

      {/* EXPORT MODAL */}
      <ExportReportModal report={activeReport} isOpen={isExportOpen} onClose={() => setIsExportOpen(false)} />

    </div>
  );
};
