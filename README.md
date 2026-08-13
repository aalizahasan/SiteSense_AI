# SiteSense AI — B2B Website Auditing & Performance SaaS

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.1-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4.0-06B6D4.svg)](https://tailwindcss.com/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688.svg)](https://fastapi.tiangolo.com/)
[![Netlify Status](https://img.shields.io/badge/Netlify-Ready-00C7B7.svg)](https://www.netlify.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> **Understand What's Holding Your Website Back.**  
> SiteSense AI is a commercial-grade B2B SaaS website auditing platform that converts complex technical website metrics into actionable business growth strategies. Users enter any website URL (`https://example.com`) to receive a comprehensive health report covering **Performance, SEO, Accessibility, Content Quality, Technical Health, and Security Best Practices**, coupled with an AI-generated priority roadmap, competitor benchmarking, historical monitoring, and executive PDF export.

---

## 🚀 Live Demo & Repository Links

- 🌐 **Live Web Application**: [https://sitesense-ai.netlify.app](https://sitesense-ai.netlify.app)
- 💻 **GitHub Repository**: [https://github.com/aalizahasan/SiteSense_AI](https://github.com/aalizahasan/SiteSense_AI)
- 🏆 **System Architecture & Portfolio Case Study**: [http://localhost:5173/showcase](http://localhost:5173/showcase)

---

## 🎨 Design System — "Midnight Moss & Electric Neon Mint"

- **Canvas Base**: Midnight Moss & Obsidian Deep Black (`#050806`, `#0a0f0c`, `#111915`) with organic topography background mesh lighting (`radial-gradient(rgba(34, 197, 94, 0.18))`).
- **Primary Accents**: **Electric Neon Mint / Luminous Lime** (`#00ff87`, `#22c55e`, `#10b981`) and **Electric Cyan** (`#06b6d4`).
- **Glassmorphism Panels**: Deep Moss Glass Panels (`moss-card`) with 1px glowing green borders (`border: 1px solid rgba(34, 197, 94, 0.2)`).
- **Typography**: Inter (UI typography) & JetBrains Mono (Technical metrics & score badges).

---

## 🌟 Key Features

### 1. Real-Time 6-Step Audit Scanner
Accepts any website URL (`https://example.com`), validates domain headers, and executes a 6-step scanner animation:
1. Connecting & Validating Domain Headers
2. Fetching HTML Markup & Asset Bundles
3. Parsing Metadata, Headings, Canonical & OG Tags
4. Calculating Performance & Core Web Vitals
5. Running Accessibility & Contrast Audit
6. Generating AI Priority Roadmap & Synthesis

### 2. Pre-Scanned Demo Web Sites
Pre-loaded with 3 realistic pre-scanned websites for instant demonstration without external API latency:
- **Lumina Fashion Store** (`store.luminafashion.com` - Overall Score 78/100)
- **Apex Creative Agency** (`agency.apexcreative.io` - Overall Score 84/100)
- **PulseFlow AI SaaS** (`cloud.pulseflow.io` - Overall Score 91/100)

### 3. Executive Summary & Category Score Gauges
- **Overall Health Score** (e.g., 78/100) with radial health gauge and AI executive critique.
- **6 Category Score Cards**: SEO (71), Performance (72), Accessibility (88), Content (74), Technical (80), Best Practices (85).

### 4. Deep Technical SEO Inspector
Inspects 10 technical SEO factors with Passed / Warning / Critical badges:
- Meta Title Tag length & keyword optimization
- Meta Description tag length
- Heading Hierarchy (`H1`-`H6`)
- Canonical Tag validation & duplicate content prevention
- Robots.txt availability
- XML Sitemap Index
- Image Alt attributes & screen reader tags
- Open Graph (`og:title`, `og:image`, `og:description`)
- Schema.org Structured Data
- Internal Link Architecture & 404 detection

### 5. Performance & Core Web Vitals Engine
- Core Web Vitals metrics: **TTFB** (ms), **FCP** (s), **LCP** (s), **CLS**, **TTI** (s).
- Asset payload sizes: JS Bundle Size, CSS Size, Images, Fonts.
- Interactive Recharts asset payload distribution chart.

### 6. WCAG 2.1 Accessibility Audit
- Identifies screen reader accessibility barriers, missing image alt attributes, improper heading order, ARIA attribute errors, and color contrast compliance (WCAG AA).

### 7. AI Content Quality & CTA Critique
- Evaluates Flesch-Kincaid Readability Score (e.g., 78/100).
- Content Structure Grade (A/B/C/D).
- Top Focus Keywords & Density percentage table.
- Primary Call-To-Action (CTA) conversion clarity critique.

### 8. AI-Generated Actionable Priority Roadmap
Categorized Critical, High, Medium, and Low priority action items detailing:
- **Problem**: What issue was detected on the site.
- **Why It Matters**: Business and traffic implications.
- **How to Fix It**: Step-by-step developer resolution guide.
- **Expected Impact**: Expected organic growth or conversion percentage gain.

### 9. Competitor Metric Benchmarking
- Enter competitor URLs (`https://everlane.com`) to compare metrics side-by-side using Recharts radar and bar chart visualizers.

### 10. Continuous Website Monitoring & Historical Trends
- Save websites to monitor over time.
- Track score change deltas (`+6 pts`), newly discovered vs resolved issues, and historical progression line charts.

### 11. Printable PDF Export & Share Link
- Trigger a clean printable PDF report format (`window.print()`).
- Instant shareable report link generator copied to clipboard.

---

## 🛠️ Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend Core** | React 18, TypeScript, Vite 6, React Router v7 |
| **Styling & Icons** | Tailwind CSS v4, Lucide React (25+ vector icons), Custom Glassmorphism CSS |
| **Analytics & Data Vis** | Recharts (AreaChart, BarChart, LineChart, RadarChart) |
| **State Management** | React Context API, LocalStorage Persistence |
| **Backend API** | FastAPI (Python REST API), Uvicorn ASGI Server |
| **Database Schema** | SQLAlchemy ORM (11 Relational Database Models) |
| **Deployment** | Netlify (SPA Redirects, `netlify.toml`), Git |

---

## 📁 Repository Structure

```
SiteSense_AI/
├── index.html                      # HTML5 Entry point with Google Fonts (Inter & JetBrains Mono)
├── package.json                    # Project metadata & npm dependencies
├── vite.config.ts                  # Vite bundler configuration
├── tailwind.config.js              # Midnight Moss & Neon Mint color tokens
├── postcss.config.js               # Tailwind CSS v4 PostCSS config
├── tsconfig.json                   # TypeScript root config
├── netlify.toml                    # Netlify production deployment rules
├── public/
│   └── _redirects                  # Netlify SPA route fallback (/* /index.html 200)
├── backend/
│   ├── main.py                     # FastAPI REST server application & endpoints
│   ├── models.py                   # 11 SQLAlchemy ORM relational database models
│   └── requirements.txt            # Python dependencies
└── src/
    ├── main.tsx                    # Application bootstrap
    ├── App.tsx                     # Main layout & router setup
    ├── index.css                   # Midnight Moss background & glass card utilities
    ├── types/
    │   └── index.ts                # TypeScript domain interfaces
    ├── mock/
    │   └── demoSites.ts            # Pre-scanned demo dataset (Lumina, Apex, PulseFlow)
    ├── services/
    │   ├── auditEngine.ts          # Audit scanner simulation & score calculators
    │   ├── competitorEngine.ts     # Competitor comparison engine
    │   ├── pdfExporter.ts          # PDF print exporter & shareable link copy
    │   └── storageService.ts       # LocalStorage persistence service
    ├── context/
    │   └── AppContext.tsx          # Global React state context provider
    ├── components/
    │   ├── layout/
    │   │   ├── Header.tsx          # Top bar with URL scanner input & demo selector pills
    │   │   ├── Footer.tsx          # Deep dark footer with topography mesh background
    │   │   └── ScanProgressModal.tsx # 6-step audit scanner modal
    │   └── audit/
    │       ├── ScoreGauge.tsx      # Overall score gauge & 6 category score cards
    │       ├── SEOAuditView.tsx    # Technical SEO metadata inspector table
    │       ├── PerformanceView.tsx # Core Web Vitals & asset size charts
    │       ├── AccessibilityView.tsx # WCAG accessibility barriers table
    │       ├── ContentAnalysisView.tsx # AI readability & CTA clarity critique
    │       ├── AIRoadmapView.tsx   # Prioritized Critical/High/Medium/Low roadmap
    │       ├── CompetitorView.tsx  # Side-by-side competitor radar/bar charts
    │       ├── MonitoringView.tsx  # Saved websites & historical trend line chart
    │       └── ExportReportModal.tsx # Printable PDF view & share link generator
    └── pages/
        ├── LandingPage.tsx         # Hero with URL scanner bar & live report preview
        ├── AuditReportPage.tsx     # Interactive audit workspace (SEO, Speed, AI Roadmap)
        ├── DashboardPage.tsx       # Continuous monitoring dashboard
        ├── CompetitorPage.tsx      # Competitor benchmarking workspace
        └── ShowcasePage.tsx        # Portfolio case study (/showcase)
```

---

## 🗄️ Database Schema (11 SQLAlchemy ORM Models)

SiteSense AI includes 11 relational database models defined in `backend/models.py`:

1. `User`: `id`, `email`, `password_hash`, `company`, `plan`, `created_at`
2. `Website`: `id`, `user_id`, `domain`, `url`, `created_at`, `last_scanned_at`
3. `Scan`: `id`, `website_id`, `overall_score`, `seo_score`, `performance_score`, `accessibility_score`, `content_score`, `technical_score`, `best_practices_score`, `created_at`
4. `Page`: `id`, `scan_id`, `url`, `status_code`, `load_time_ms`, `page_size_kb`
5. `SEOIssue`: `id`, `scan_id`, `category`, `severity`, `issue_type`, `title`, `description`, `recommendation`
6. `PerformanceMetric`: `id`, `scan_id`, `ttfb_ms`, `fcp_ms`, `lcp_ms`, `cls`, `tti_ms`, `total_request_count`, `js_size_kb`, `css_size_kb`, `image_size_kb`
7. `AccessibilityIssue`: `id`, `scan_id`, `element`, `selector`, `issue_type`, `wcag_level`, `recommendation`
8. `ContentReport`: `id`, `scan_id`, `readability_score`, `word_count`, `keyword_density`, `cta_clarity_score`, `ai_critique`
9. `Recommendation`: `id`, `scan_id`, `priority`, `problem`, `why_it_matters`, `how_to_fix`, `expected_impact`
10. `Competitor`: `id`, `website_id`, `competitor_url`, `overall_score`, `seo_score`, `performance_score`
11. `ScanHistory`: `id`, `website_id`, `scan_date`, `score`, `issues_count`, `resolved_count`

---

## ⚡ Quick Start & Installation

### Prerequisites
- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher)
- **Python** 3.10+ *(optional, for running backend server)*

### 1. Clone the Repository
```bash
git clone https://github.com/aalizahasan/SiteSense_AI.git
cd SiteSense_AI
```

### 2. Frontend Local Setup
```bash
# Install dependencies
npm install

# Launch Vite development server
npm run dev
```
Open **`http://localhost:5173`** in your browser.

### 3. Backend FastAPI Setup (Optional)
```bash
cd backend

# Create & activate virtual environment
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install requirements
pip install -r requirements.txt

# Run Uvicorn server
uvicorn main:app --reload --port 8000
```
API Documentation live at **`http://localhost:8000/docs`**.

---

## 🚀 Netlify Deployment

This repository is **100% Netlify-Ready**:

### Method A: Netlify Drag & Drop (60 Seconds)
1. Run `npm run build` locally.
2. Log into **[app.netlify.com](https://app.netlify.com)**.
3. Drag & drop the generated **`dist`** folder into Netlify.

### Method B: Continuous Deployment via GitHub
1. Connect your GitHub repository `https://github.com/aalizahasan/SiteSense_AI` to Netlify.
2. Build Settings:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
3. Netlify will build & deploy automatically on every `git push`!

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

## 👤 Author

**Aliza Hasan**
- GitHub: [@aalizahasan](https://github.com/aalizahasan)
- Repository: [aalizahasan/SiteSense_AI](https://github.com/aalizahasan/SiteSense_AI)
- Live Web Application: [https://sitesense-ai.netlify.app](https://sitesense-ai.netlify.app)
