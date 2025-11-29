/**
 * Enhanced PDF generation utilities
 */

export interface PDFOptions {
  filename?: string;
  margin?: number;
  format?: 'a4' | 'letter';
  orientation?: 'portrait' | 'landscape';
}

/**
 * Generate PDF from HTML element with enhanced options
 */
export async function generatePDF(element: HTMLElement, options: PDFOptions = {}): Promise<void> {
  if (typeof window === 'undefined' || !(window as any).html2pdf) {
    throw new Error('html2pdf library not loaded');
  }

  const {
    filename = 'umowa.pdf',
    margin = 20,
    format = 'a4',
    orientation = 'portrait',
  } = options;

  const opt = {
    margin,
    filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: 'mm', format, orientation },
  };

  // @ts-ignore
  await window.html2pdf().set(opt).from(element).save();
}

/**
 * Add watermark to PDF (requires html2pdf pro or custom implementation)
 */
export function addWatermark(text: string, element: HTMLElement): void {
  const watermark = document.createElement('div');
  watermark.style.position = 'absolute';
  watermark.style.top = '50%';
  watermark.style.left = '50%';
  watermark.style.transform = 'translate(-50%, -50%) rotate(-45deg)';
  watermark.style.fontSize = '48px';
  watermark.style.color = 'rgba(0, 0, 0, 0.1)';
  watermark.style.zIndex = '1000';
  watermark.style.pointerEvents = 'none';
  watermark.textContent = text;
  
  const container = element.parentElement || element;
  container.style.position = 'relative';
  container.appendChild(watermark);
}


