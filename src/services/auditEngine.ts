import type { ScanReport } from '../types';
import { demoReportLumina, demoReportApex, demoReportPulseFlow } from '../mock/demoSites';

export class AuditEngineService {

  /**
   * Validate input URL string
   */
  static validateUrl(inputUrl: string): { isValid: boolean; formattedUrl: string; domain: string } {
    let clean = inputUrl.trim();
    if (!clean.startsWith('http://') && !clean.startsWith('https://')) {
      clean = 'https://' + clean;
    }

    try {
      const parsed = new URL(clean);
      const domain = parsed.hostname.replace('www.', '');
      const isValid = domain.includes('.');
      return { isValid, formattedUrl: parsed.href, domain };
    } catch {
      return { isValid: false, formattedUrl: clean, domain: clean };
    }
  }

  /**
   * Run Website Audit Scanner
   */
  static async runScan(targetUrl: string, onProgress?: (step: number, label: string) => void): Promise<ScanReport> {
    const { formattedUrl, domain } = this.validateUrl(targetUrl);

    // Matching Demo Sites if URL matches demo domains
    if (domain.includes('lumina')) return demoReportLumina;
    if (domain.includes('apex')) return demoReportApex;
    if (domain.includes('pulseflow')) return demoReportPulseFlow;

    // Simulation steps for realistic scanning progress
    const steps = [
      '1. Connecting & Validating Domain Headers...',
      '2. Fetching HTML Markup & Asset Bundles...',
      '3. Parsing Metadata, Headings, Canonical & OG Tags...',
      '4. Calculating Performance & Core Web Vitals...',
      '5. Running Accessibility & Contrast Audit...',
      '6. Generating AI Priority Roadmap & Synthesis...'
    ];

    for (let i = 0; i < steps.length; i++) {
      if (onProgress) onProgress(i + 1, steps[i]);
      await new Promise(res => setTimeout(res, 500));
    }

    // Dynamic Report Generation for custom user URLs
    const overallScore = Math.floor(Math.random() * 20) + 75; // e.g. 75 to 95
    const performanceScore = Math.floor(Math.random() * 25) + 70;
    const seoScore = Math.floor(Math.random() * 20) + 74;
    const accessibilityScore = Math.floor(Math.random() * 15) + 82;
    const contentScore = Math.floor(Math.random() * 20) + 72;

    return {
      id: `scan_${Date.now()}`,
      url: formattedUrl,
      domain,
      scannedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      overallScore,
      performanceScore,
      seoScore,
      accessibilityScore,
      contentScore,
      technicalScore: Math.floor(Math.random() * 15) + 80,
      bestPracticesScore: Math.floor(Math.random() * 15) + 82,
      aiExecutiveSummary: `SiteSense AI completed audit for ${domain}. The website displays strong technical foundations with an overall health rating of ${overallScore}/100. Core opportunities for organic traffic growth include optimizing image alt tags, reducing uncompressed JS bundles, and clarifying the main Call-To-Action above the fold.`,
      seoAudit: {
        ...demoReportLumina.seoAudit,
        score: seoScore,
        title: {
          ...demoReportLumina.seoAudit.title,
          value: `${domain.split('.')[0].toUpperCase()} — Official Website & Services`
        }
      },
      performanceMetrics: {
        ...demoReportLumina.performanceMetrics,
        score: performanceScore,
        pageSizeMb: Number((Math.random() * 2 + 1.2).toFixed(1)),
        fcpSec: Number((Math.random() * 1.5 + 0.8).toFixed(1)),
        lcpSec: Number((Math.random() * 2 + 1.5).toFixed(1))
      },
      accessibilityAudit: {
        ...demoReportLumina.accessibilityAudit,
        score: accessibilityScore
      },
      contentAnalysis: {
        ...demoReportLumina.contentAnalysis,
        score: contentScore
      },
      roadmap: demoReportLumina.roadmap,
      competitors: [
        {
          id: 'comp_custom_1',
          name: `Competitor A (${domain})`,
          url: `https://competitor-a.${domain}`,
          overallScore: overallScore + 4,
          seoScore: seoScore + 5,
          performanceScore: performanceScore + 3,
          accessibilityScore: 90,
          contentScore: 82,
          loadTimeSec: 1.6,
          requestCount: 38
        },
        {
          id: 'comp_custom_2',
          name: `Competitor B (${domain})`,
          url: `https://competitor-b.${domain}`,
          overallScore: overallScore - 6,
          seoScore: seoScore - 4,
          performanceScore: performanceScore - 5,
          accessibilityScore: 81,
          contentScore: 70,
          loadTimeSec: 2.8,
          requestCount: 62
        }
      ],
      history: [
        {
          id: 'hist_c1',
          scanDate: '2026-07-01',
          overallScore: overallScore - 8,
          seoScore: seoScore - 10,
          performanceScore: performanceScore - 6,
          accessibilityScore: accessibilityScore - 4,
          newIssuesCount: 6,
          resolvedIssuesCount: 2
        },
        {
          id: 'hist_c2',
          scanDate: new Date().toISOString().split('T')[0],
          overallScore,
          seoScore,
          performanceScore,
          accessibilityScore,
          newIssuesCount: 2,
          resolvedIssuesCount: 6
        }
      ]
    };
  }

}
