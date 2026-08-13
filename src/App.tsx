import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ScanProgressModal } from './components/layout/ScanProgressModal';

// Pages
import { LandingPage } from './pages/LandingPage';
import { AuditReportPage } from './pages/AuditReportPage';
import { DashboardPage } from './pages/DashboardPage';
import { CompetitorPage } from './pages/CompetitorPage';
import { ShowcasePage } from './pages/ShowcasePage';

export const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050806] text-slate-100 flex flex-col font-sans selection:bg-neon-mint/30 selection:text-neon-mint">
      
      {/* TOP HEADER */}
      <Header />
      
      {/* MAIN PAGE VIEW */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/report" element={<AuditReportPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/competitors" element={<CompetitorPage />} />
          <Route path="/showcase" element={<ShowcasePage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* FOOTER */}
      <Footer />

      {/* 6-STEP SCANNER MODAL */}
      <ScanProgressModal />

    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <Router>
        <AppLayout />
      </Router>
    </AppProvider>
  );
}

export default App;
