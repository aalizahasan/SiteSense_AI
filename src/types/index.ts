export type Severity = 'Critical' | 'Warning' | 'Passed';
export type PriorityLevel = 'Critical' | 'High' | 'Medium' | 'Low';

export interface SEOItem {
  id: string;
  name: string;
  status: Severity;
  value: string;
  details: string;
  recommendation?: string;
}

export interface SEOAudit {
  score: number;
  title: SEOItem;
  metaDescription: SEOItem;
  headings: SEOItem;
  canonical: SEOItem;
  robots: SEOItem;
  sitemap: SEOItem;
  imageAlt: SEOItem;
  openGraph: SEOItem;
  structuredData: SEOItem;
  internalLinks: SEOItem;
  passedCount: number;
  warningCount: number;
  criticalCount: number;
}

export interface PerformanceMetrics {
  score: number;
  pageSizeMb: number;
  requestCount: number;
  imageOptimizationScore: number;
  jsSizeKb: number;
  cssSizeKb: number;
  cachingHeaderScore: number;
  ttfbMs: number;
  fcpSec: number;
  lcpSec: number;
  cls: number;
  ttiSec: number;
}

export interface AccessibilityItem {
  id: string;
  category: 'Alt Text' | 'Headings' | 'Form Labels' | 'Contrast' | 'ARIA' | 'Keyboard Navigation';
  element: string;
  issue: string;
  wcagLevel: 'A' | 'AA' | 'AAA';
  status: Severity;
}

export interface AccessibilityAudit {
  score: number;
  items: AccessibilityItem[];
  missingAltCount: number;
  headingErrorsCount: number;
  ariaErrorsCount: number;
  contrastWarningsCount: number;
}

export interface ContentAnalysis {
  score: number;
  readabilityScore: number; // e.g. 85/100 (Flesch-Kincaid)
  contentStructureGrade: 'A' | 'B' | 'C' | 'D';
  keywordRelevanceScore: number;
  contentClarityScore: number;
  ctaEffectivenessScore: number;
  wordCount: number;
  aiCritiqueSummary: string;
  topKeywords: { keyword: string; densityPercent: number; count: number }[];
}

export interface AIRoadmapItem {
  id: string;
  priority: PriorityLevel;
  category: 'SEO' | 'Performance' | 'Accessibility' | 'Content' | 'Technical';
  problem: string;
  whyItMatters: string;
  howToFix: string;
  expectedImpact: string;
}

export interface CompetitorData {
  id: string;
  name: string;
  url: string;
  overallScore: number;
  seoScore: number;
  performanceScore: number;
  accessibilityScore: number;
  contentScore: number;
  loadTimeSec: number;
  requestCount: number;
}

export interface HistoricalScan {
  id: string;
  scanDate: string;
  overallScore: number;
  seoScore: number;
  performanceScore: number;
  accessibilityScore: number;
  newIssuesCount: number;
  resolvedIssuesCount: number;
}

export interface ScanReport {
  id: string;
  url: string;
  domain: string;
  scannedAt: string;
  overallScore: number;
  performanceScore: number;
  seoScore: number;
  accessibilityScore: number;
  contentScore: number;
  technicalScore: number;
  bestPracticesScore: number;
  aiExecutiveSummary: string;
  seoAudit: SEOAudit;
  performanceMetrics: PerformanceMetrics;
  accessibilityAudit: AccessibilityAudit;
  contentAnalysis: ContentAnalysis;
  roadmap: AIRoadmapItem[];
  competitors: CompetitorData[];
  history: HistoricalScan[];
}

export interface WebsiteMonitoring {
  id: string;
  url: string;
  domain: string;
  lastScannedAt: string;
  currentScore: number;
  previousScore: number;
  scoreChange: number; // e.g. +6 or -2
  openIssuesCount: number;
  newIssuesCount: number;
  resolvedIssuesCount: number;
  status: 'Healthy' | 'Needs Attention' | 'Critical';
}

export interface DemoSite {
  id: string;
  name: string;
  type: 'E-Commerce Store' | 'Creative Agency' | 'Startup SaaS';
  url: string;
  overallScore: number;
  report: ScanReport;
}
