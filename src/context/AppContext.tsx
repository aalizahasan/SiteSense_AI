import React, { createContext, useContext, useState } from 'react';
import type { ScanReport, WebsiteMonitoring, DemoSite, CompetitorData } from '../types';
import { demoSites } from '../mock/demoSites';
import { AuditEngineService } from '../services/auditEngine';
import { CompetitorEngineService } from '../services/competitorEngine';
import { StorageService } from '../services/storageService';

interface AppContextType {
  activeReport: ScanReport;
  isScanning: boolean;
  scanStep: number;
  scanStepLabel: string;
  savedWebsites: WebsiteMonitoring[];
  demoSitesList: DemoSite[];
  selectedDemoId: string;
  runAudit: (url: string) => Promise<void>;
  loadDemoSite: (demoId: string) => void;
  saveCurrentToMonitoring: () => void;
  addCompetitorToReport: (competitorUrl: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeReport, setActiveReport] = useState<ScanReport>(() => StorageService.getActiveReport());
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(1);
  const [scanStepLabel, setScanStepLabel] = useState('Initializing scan engine...');
  const [savedWebsites, setSavedWebsites] = useState<WebsiteMonitoring[]>(() => StorageService.getSavedWebsites());
  const [selectedDemoId, setSelectedDemoId] = useState<string>('demo_lumina');

  const runAudit = async (url: string) => {
    if (!url.trim()) return;
    setIsScanning(true);
    setScanStep(1);

    try {
      const report = await AuditEngineService.runScan(url, (step, label) => {
        setScanStep(step);
        setScanStepLabel(label);
      });

      setActiveReport(report);
      StorageService.saveActiveReport(report);
      setIsScanning(false);
    } catch (e) {
      console.error(e);
      setIsScanning(false);
    }
  };

  const loadDemoSite = (demoId: string) => {
    const found = demoSites.find(d => d.id === demoId);
    if (found) {
      setSelectedDemoId(demoId);
      setActiveReport(found.report);
      StorageService.saveActiveReport(found.report);
    }
  };

  const saveCurrentToMonitoring = () => {
    const updatedSites = StorageService.saveWebsiteToMonitoring(activeReport);
    setSavedWebsites(updatedSites);
  };

  const addCompetitorToReport = (competitorUrl: string) => {
    const newComp: CompetitorData = CompetitorEngineService.analyzeCompetitor(activeReport.domain, competitorUrl);
    const updated: ScanReport = {
      ...activeReport,
      competitors: [...activeReport.competitors, newComp]
    };
    setActiveReport(updated);
    StorageService.saveActiveReport(updated);
  };

  return (
    <AppContext.Provider
      value={{
        activeReport,
        isScanning,
        scanStep,
        scanStepLabel,
        savedWebsites,
        demoSitesList: demoSites,
        selectedDemoId,
        runAudit,
        loadDemoSite,
        saveCurrentToMonitoring,
        addCompetitorToReport
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
