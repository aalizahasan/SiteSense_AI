import type { ScanReport } from '../types';

export class PDFExporterService {
  /**
   * Trigger browser print dialog formatted as a clean PDF export
   */
  static printPDFReport() {
    window.print();
  }

  /**
   * Copy shareable link
   */
  static async copyShareableLink(reportId: string): Promise<boolean> {
    const shareUrl = `${window.location.origin}/report/${reportId}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      return true;
    } catch {
      return false;
    }
  }
}
