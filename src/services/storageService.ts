import type { ScanReport, WebsiteMonitoring } from '../types';
import { demoReportLumina } from '../mock/demoSites';

const STORAGE_KEYS = {
  ACTIVE_REPORT: 'sitesense_active_report',
  SAVED_WEBSITES: 'sitesense_saved_websites',
  SCAN_HISTORY: 'sitesense_scan_history'
};

export class StorageService {
  
  static getActiveReport(): ScanReport {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ACTIVE_REPORT);
      return stored ? JSON.parse(stored) : demoReportLumina;
    } catch {
      return demoReportLumina;
    }
  }

  static saveActiveReport(report: ScanReport) {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_REPORT, JSON.stringify(report));
    } catch (e) {
      console.error('Failed to save report', e);
    }
  }

  static getSavedWebsites(): WebsiteMonitoring[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.SAVED_WEBSITES);
      if (stored) return JSON.parse(stored);
      
      const defaultSites: WebsiteMonitoring[] = [
        {
          id: 'site_lumina',
          url: 'https://store.luminafashion.com',
          domain: 'store.luminafashion.com',
          lastScannedAt: '2026-08-12 17:30',
          currentScore: 78,
          previousScore: 72,
          scoreChange: 6,
          openIssuesCount: 14,
          newIssuesCount: 2,
          resolvedIssuesCount: 8,
          status: 'Healthy'
        },
        {
          id: 'site_apex',
          url: 'https://agency.apexcreative.io',
          domain: 'agency.apexcreative.io',
          lastScannedAt: '2026-08-12 18:10',
          currentScore: 84,
          previousScore: 80,
          scoreChange: 4,
          openIssuesCount: 8,
          newIssuesCount: 1,
          resolvedIssuesCount: 5,
          status: 'Healthy'
        },
        {
          id: 'site_pulseflow',
          url: 'https://cloud.pulseflow.io',
          domain: 'cloud.pulseflow.io',
          lastScannedAt: '2026-08-12 18:15',
          currentScore: 91,
          previousScore: 90,
          scoreChange: 1,
          openIssuesCount: 3,
          newIssuesCount: 0,
          resolvedIssuesCount: 4,
          status: 'Healthy'
        }
      ];

      localStorage.setItem(STORAGE_KEYS.SAVED_WEBSITES, JSON.stringify(defaultSites));
      return defaultSites;
    } catch {
      return [];
    }
  }

  static saveWebsiteToMonitoring(report: ScanReport): WebsiteMonitoring[] {
    const sites = this.getSavedWebsites();
    const existingIndex = sites.findIndex(s => s.domain === report.domain);

    const updated: WebsiteMonitoring = {
      id: `site_${Date.now()}`,
      url: report.url,
      domain: report.domain,
      lastScannedAt: report.scannedAt,
      currentScore: report.overallScore,
      previousScore: existingIndex >= 0 ? sites[existingIndex].currentScore : report.overallScore - 4,
      scoreChange: existingIndex >= 0 ? report.overallScore - sites[existingIndex].currentScore : 4,
      openIssuesCount: report.seoAudit.warningCount + report.seoAudit.criticalCount,
      newIssuesCount: 2,
      resolvedIssuesCount: 5,
      status: report.overallScore >= 80 ? 'Healthy' : report.overallScore >= 70 ? 'Needs Attention' : 'Critical'
    };

    if (existingIndex >= 0) {
      sites[existingIndex] = updated;
    } else {
      sites.unshift(updated);
    }

    try {
      localStorage.setItem(STORAGE_KEYS.SAVED_WEBSITES, JSON.stringify(sites));
    } catch (e) {
      console.error(e);
    }

    return sites;
  }

}
