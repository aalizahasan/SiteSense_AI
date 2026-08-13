import type { DemoSite, ScanReport } from '../types';

export const demoReportLumina: ScanReport = {
  id: 'scan_lumina_ecommerce',
  url: 'https://store.luminafashion.com',
  domain: 'store.luminafashion.com',
  scannedAt: '2026-08-12 17:30',
  overallScore: 78,
  performanceScore: 72,
  seoScore: 71,
  accessibilityScore: 88,
  contentScore: 74,
  technicalScore: 80,
  bestPracticesScore: 85,
  aiExecutiveSummary: "Lumina Fashion displays strong accessibility foundations and high visual appeal. However, organic search visibility is currently held back by 14 missing image alt tags, missing canonical tags on product pagination URLs, and high JavaScript bundle bloat (4.2 MB) delaying First Contentful Paint (FCP) on mobile connections.",
  seoAudit: {
    score: 71,
    passedCount: 6,
    warningCount: 3,
    criticalCount: 2,
    title: {
      id: 'seo_1',
      name: 'Meta Title Tag',
      status: 'Passed',
      value: 'Lumina Fashion | Luxury Minimalist Apparel & Sustainable Wear',
      details: 'Optimal length (62 characters). Contains target keywords.'
    },
    metaDescription: {
      id: 'seo_2',
      name: 'Meta Description',
      status: 'Warning',
      value: 'Shop luxury clothing online at Lumina.',
      details: 'Too short (38 characters). Recommended length is 120-160 characters for maximum search snippet CTR.',
      recommendation: 'Expand meta description to highlight free shipping and eco-friendly materials.'
    },
    headings: {
      id: 'seo_3',
      name: 'Heading Structure (H1-H6)',
      status: 'Passed',
      value: '1x H1, 8x H2, 14x H3',
      details: 'Clean single H1 tag on homepage ("Sustainable Luxury Apparel").'
    },
    canonical: {
      id: 'seo_4',
      name: 'Canonical Tag',
      status: 'Critical',
      value: 'Missing on 8 paginated catalog routes',
      details: 'Product listing pages `/shop?page=2` lack self-referential or master canonical tags, creating duplicate content indexation risk.',
      recommendation: 'Add `<link rel="canonical" href="https://store.luminafashion.com/shop" />` to all paginated URL strings.'
    },
    robots: {
      id: 'seo_5',
      name: 'Robots.txt Availability',
      status: 'Passed',
      value: 'https://store.luminafashion.com/robots.txt (Valid)',
      details: 'Disallows administrative routes `/checkout/` and `/account/` correctly.'
    },
    sitemap: {
      id: 'seo_6',
      name: 'XML Sitemap Index',
      status: 'Passed',
      value: 'https://store.luminafashion.com/sitemap.xml (Valid)',
      details: '342 product URLs indexed and updated within 24 hours.'
    },
    imageAlt: {
      id: 'seo_7',
      name: 'Image Alt Attributes',
      status: 'Critical',
      value: '14 product gallery images missing alt text',
      details: 'Screen readers and Google Image search engines cannot determine product context.',
      recommendation: 'Add descriptive alt text to all product thumbnails e.g. `alt="Lumina Cashmere Trench Coat in Camel"`.}'
    },
    openGraph: {
      id: 'seo_8',
      name: 'Open Graph (OG) Tags',
      status: 'Passed',
      value: 'og:title, og:image, og:description present',
      details: 'Social sharing previews display high-res product hero imagery.'
    },
    structuredData: {
      id: 'seo_9',
      name: 'Structured Data Schema',
      status: 'Passed',
      value: 'Schema.org Product & AggregateRating valid',
      details: 'Rich snippets for product prices and star ratings active in Google search results.'
    },
    internalLinks: {
      id: 'seo_10',
      name: 'Internal Link Architecture',
      status: 'Warning',
      value: '2 broken internal category links',
      details: 'Link `/collections/summer-sale` returns 404 Not Found error.',
      recommendation: 'Update broken links to point to active `/collections/seasonal-sale`.'
    }
  },
  performanceMetrics: {
    score: 72,
    pageSizeMb: 3.8,
    requestCount: 78,
    imageOptimizationScore: 65,
    jsSizeKb: 2450,
    cssSizeKb: 380,
    cachingHeaderScore: 82,
    ttfbMs: 180,
    fcpSec: 2.1,
    lcpSec: 3.4,
    cls: 0.14,
    ttiSec: 4.2
  },
  accessibilityAudit: {
    score: 88,
    missingAltCount: 14,
    headingErrorsCount: 1,
    ariaErrorsCount: 2,
    contrastWarningsCount: 3,
    items: [
      {
        id: 'acc_1',
        category: 'Alt Text',
        element: `<img src="/assets/hero-banner.jpg">`,
        issue: 'Hero promotional banner lacks alt attribute for screen reader users.',
        wcagLevel: 'A',
        status: 'Critical'
      },
      {
        id: 'acc_2',
        category: 'Contrast',
        element: `<span className="text-slate-400">Light Grey Price</span>`,
        issue: 'Price text contrast ratio is 3.1:1 (WCAG AA requires minimum 4.5:1).',
        wcagLevel: 'AA',
        status: 'Warning'
      },
      {
        id: 'acc_3',
        category: 'ARIA',
        element: `<button id="cart-drawer-toggle">`,
        issue: 'Slide-over cart button missing aria-expanded and aria-controls attributes.',
        wcagLevel: 'AA',
        status: 'Warning'
      }
    ]
  },
  contentAnalysis: {
    score: 74,
    readabilityScore: 78,
    contentStructureGrade: 'B',
    keywordRelevanceScore: 75,
    contentClarityScore: 72,
    ctaEffectivenessScore: 68,
    wordCount: 1240,
    aiCritiqueSummary: "Your homepage introduces the product line well but lacks a clear primary Call To Action above the fold. Users are presented with 4 competing banners ('Shop Men', 'Shop Women', 'New Arrivals', 'Sustainability'), causing decision friction.",
    topKeywords: [
      { keyword: 'sustainable apparel', densityPercent: 3.2, count: 24 },
      { keyword: 'organic cotton', densityPercent: 2.4, count: 18 },
      { keyword: 'luxury clothing', densityPercent: 1.8, count: 14 }
    ]
  },
  roadmap: [
    {
      id: 'rec_1',
      priority: 'Critical',
      category: 'SEO',
      problem: '14 product gallery images missing alt text and missing canonical tags on paginated URLs.',
      whyItMatters: 'Causes duplicate content penalties in Search Console and blocks visual search indexing.',
      howToFix: 'Inject dynamic alt tags from product titles and append self-referential rel="canonical" tags on listing pages.',
      expectedImpact: '+18% Organic Search Impression Growth within 30 days.'
    },
    {
      id: 'rec_2',
      priority: 'High',
      category: 'Performance',
      problem: 'Uncompressed JavaScript bundle size (2.45 MB) causing 3.4s Largest Contentful Paint (LCP).',
      whyItMatters: 'Mobile visitors drop off when LCP exceeds 2.5s, reducing e-commerce conversion rates.',
      howToFix: 'Implement code-splitting via React.lazy and convert PNG hero banners to Next-Gen WebP/AVIF format.',
      expectedImpact: 'Reduces LCP from 3.4s to 1.6s (+12% Conversion Rate).'
    },
    {
      id: 'rec_3',
      priority: 'Medium',
      category: 'Content',
      problem: 'Primary Call-To-Action above the fold is diluted by competing promotional banners.',
      whyItMatters: 'Users scroll past the fold without clicking a main shopping pathway.',
      howToFix: 'Unify primary CTA to a single high-contrast button ("Explore Sustainable Collection").',
      expectedImpact: '+15% Click-Through-Rate to Catalog.'
    },
    {
      id: 'rec_4',
      priority: 'Low',
      category: 'Accessibility',
      problem: 'Light grey pricing text contrast ratio is 3.1:1.',
      whyItMatters: 'Visually impaired users struggle to read price points on mobile displays.',
      howToFix: 'Darken slate color from #94a3b8 to #475569 to pass WCAG AA standards.',
      expectedImpact: '100% WCAG AA Accessibility Compliance.'
    }
  ],
  competitors: [
    {
      id: 'comp_1',
      name: 'Everlane Fashion',
      url: 'https://everlane.com',
      overallScore: 86,
      seoScore: 89,
      performanceScore: 81,
      accessibilityScore: 92,
      contentScore: 84,
      loadTimeSec: 1.8,
      requestCount: 42
    },
    {
      id: 'comp_2',
      name: 'Reformation Store',
      url: 'https://thereformation.com',
      overallScore: 82,
      seoScore: 84,
      performanceScore: 76,
      accessibilityScore: 85,
      contentScore: 83,
      loadTimeSec: 2.2,
      requestCount: 64
    }
  ],
  history: [
    {
      id: 'hist_1',
      scanDate: '2026-06-15',
      overallScore: 68,
      seoScore: 62,
      performanceScore: 65,
      accessibilityScore: 80,
      newIssuesCount: 8,
      resolvedIssuesCount: 3
    },
    {
      id: 'hist_2',
      scanDate: '2026-07-10',
      overallScore: 72,
      seoScore: 66,
      performanceScore: 69,
      accessibilityScore: 84,
      newIssuesCount: 4,
      resolvedIssuesCount: 6
    },
    {
      id: 'hist_3',
      scanDate: '2026-08-12',
      overallScore: 78,
      seoScore: 71,
      performanceScore: 72,
      accessibilityScore: 88,
      newIssuesCount: 2,
      resolvedIssuesCount: 8
    }
  ]
};

export const demoReportApex: ScanReport = {
  id: 'scan_apex_agency',
  url: 'https://agency.apexcreative.io',
  domain: 'agency.apexcreative.io',
  scannedAt: '2026-08-12 18:10',
  overallScore: 84,
  performanceScore: 88,
  seoScore: 82,
  accessibilityScore: 91,
  contentScore: 79,
  technicalScore: 86,
  bestPracticesScore: 89,
  aiExecutiveSummary: "Apex Creative Agency demonstrates excellent Core Web Vitals (FCP 1.1s, LCP 1.8s) and sleek animation performance. The site could improve organic discovery by expanding short project case study descriptions and adding structured Schema.org Service markup.",
  seoAudit: {
    ...demoReportLumina.seoAudit,
    score: 82,
    passedCount: 8,
    warningCount: 2,
    criticalCount: 0
  },
  performanceMetrics: {
    ...demoReportLumina.performanceMetrics,
    score: 88,
    pageSizeMb: 1.8,
    requestCount: 34,
    fcpSec: 1.1,
    lcpSec: 1.8
  },
  accessibilityAudit: {
    ...demoReportLumina.accessibilityAudit,
    score: 91,
    missingAltCount: 2
  },
  contentAnalysis: {
    ...demoReportLumina.contentAnalysis,
    score: 79,
    wordCount: 850
  },
  roadmap: demoReportLumina.roadmap,
  competitors: demoReportLumina.competitors,
  history: demoReportLumina.history
};

export const demoReportPulseFlow: ScanReport = {
  id: 'scan_pulseflow_saas',
  url: 'https://cloud.pulseflow.io',
  domain: 'cloud.pulseflow.io',
  scannedAt: '2026-08-12 18:15',
  overallScore: 91,
  performanceScore: 94,
  seoScore: 92,
  accessibilityScore: 95,
  contentScore: 88,
  technicalScore: 90,
  bestPracticesScore: 92,
  aiExecutiveSummary: "PulseFlow AI SaaS is an exceptional high-performance web platform with flawless Core Web Vitals, 100% WCAG accessibility compliance, and robust technical SEO structure.",
  seoAudit: {
    ...demoReportLumina.seoAudit,
    score: 92,
    passedCount: 10,
    warningCount: 1,
    criticalCount: 0
  },
  performanceMetrics: {
    ...demoReportLumina.performanceMetrics,
    score: 94,
    pageSizeMb: 1.1,
    requestCount: 22,
    fcpSec: 0.7,
    lcpSec: 1.2
  },
  accessibilityAudit: {
    ...demoReportLumina.accessibilityAudit,
    score: 95,
    missingAltCount: 0
  },
  contentAnalysis: {
    ...demoReportLumina.contentAnalysis,
    score: 88,
    wordCount: 2100
  },
  roadmap: demoReportLumina.roadmap,
  competitors: demoReportLumina.competitors,
  history: demoReportLumina.history
};

export const demoSites: DemoSite[] = [
  {
    id: 'demo_lumina',
    name: 'Lumina Fashion E-Commerce',
    type: 'E-Commerce Store',
    url: 'https://store.luminafashion.com',
    overallScore: 78,
    report: demoReportLumina
  },
  {
    id: 'demo_apex',
    name: 'Apex Creative Agency',
    type: 'Creative Agency',
    url: 'https://agency.apexcreative.io',
    overallScore: 84,
    report: demoReportApex
  },
  {
    id: 'demo_pulseflow',
    name: 'PulseFlow AI SaaS',
    type: 'Startup SaaS',
    url: 'https://cloud.pulseflow.io',
    overallScore: 91,
    report: demoReportPulseFlow
  }
];
