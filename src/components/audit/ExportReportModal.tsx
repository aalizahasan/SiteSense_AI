import React, { useState } from 'react';
import { Download, Share2, Check, X, ShieldCheck, Printer } from 'lucide-react';
import type { ScanReport } from '../../types';
import { PDFExporterService } from '../../services/pdfExporter';

export const ExportReportModal: React.FC<{ report: ScanReport; isOpen: boolean; onClose: () => void }> = ({
  report,
  isOpen,
  onClose
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyLink = async () => {
    const success = await PDFExporterService.copyShareableLink(report.id);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    PDFExporterService.printPDFReport();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#050806]/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="moss-card p-6 max-w-3xl w-full space-y-6 relative border border-emerald-500/30 bg-[#0a0f0c] text-slate-100 my-8">
        
        {/* HEADER BAR */}
        <div className="flex items-center justify-between border-b border-moss-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-neon-mint/10 text-neon-mint border border-neon-mint/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white font-mono">Executive Audit Report PDF Export</h3>
              <p className="text-xs text-slate-400 font-mono">Domain: {report.domain} • Scanned {report.scannedAt}</p>
            </div>
          </div>

          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#050806] border border-moss-700">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-neon-mint to-neon-emerald hover:from-neon-lime hover:to-neon-mint text-moss-950 font-extrabold text-xs shadow-md shadow-neon-mint/20 flex items-center gap-1.5 transition-all hover:scale-105"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>
          </div>

          <button
            onClick={handleCopyLink}
            className="px-4 py-2 rounded-xl bg-neon-cyan/10 hover:bg-neon-cyan/20 border border-neon-cyan/30 text-neon-cyan font-bold text-xs flex items-center gap-1.5 transition-colors font-mono"
          >
            {copied ? <Check className="w-4 h-4 text-neon-mint" /> : <Share2 className="w-4 h-4" />}
            <span>{copied ? 'Link Copied to Clipboard!' : 'Copy Shareable Link'}</span>
          </button>
        </div>

        {/* PRINTABLE REPORT PREVIEW CANVAS */}
        <div className="p-6 rounded-2xl bg-white text-slate-900 space-y-6 font-sans border border-slate-200">
          
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">SiteSense AI Executive Report</h2>
              <p className="text-xs text-slate-500 font-mono">Target Domain: {report.domain}</p>
            </div>
            <div className="text-right font-mono">
              <span className="text-3xl font-extrabold text-emerald-600">{report.overallScore}/100</span>
              <span className="text-[10px] text-slate-500 block">Overall Health Grade</span>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-700">Executive Summary</h4>
            <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200">
              {report.aiExecutiveSummary}
            </p>
          </div>

          {/* SCORES SUMMARY */}
          <div className="grid grid-cols-3 gap-3 font-mono text-center text-xs">
            <div className="p-2.5 rounded bg-slate-100 border">SEO: <strong>{report.seoScore}/100</strong></div>
            <div className="p-2.5 rounded bg-slate-100 border">Speed: <strong>{report.performanceScore}/100</strong></div>
            <div className="p-2.5 rounded bg-slate-100 border">Accessibility: <strong>{report.accessibilityScore}/100</strong></div>
          </div>

          {/* ROADMAP FIXES */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-700">Top Priority Action Plan</h4>
            <div className="space-y-2 text-xs">
              {report.roadmap.slice(0, 3).map((item, idx) => (
                <div key={idx} className="p-3 rounded bg-slate-50 border space-y-1">
                  <div className="font-bold text-slate-900">[{item.priority} Priority] {item.problem}</div>
                  <div className="text-slate-600">Fix: {item.howToFix}</div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
