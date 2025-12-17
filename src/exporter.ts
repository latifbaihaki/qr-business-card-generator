import { jsPDF } from 'jspdf';
import { ExportOptions } from './types';

/**
 * Downloads data URI as file (browser only)
 */
function downloadDataURI(dataUri: string, filename: string, mimeType: string): void {
  if (typeof document === 'undefined') {
    throw new Error('Download functionality is only available in browser environment');
  }

  const link = document.createElement('a');
  link.href = dataUri;
  link.download = filename;
  link.style.display = 'none';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Exports QR code as PNG file
 */
export function exportAsPNG(
  dataUri: string,
  options?: ExportOptions
): void {
  const filename = options?.filename || 'qr-business-card.png';
  downloadDataURI(dataUri, filename, 'image/png');
}

/**
 * Exports QR code as SVG file
 */
export function exportAsSVG(
  svgString: string,
  options?: ExportOptions
): void {
  if (typeof document === 'undefined') {
    throw new Error('SVG export is only available in browser environment');
  }

  const filename = options?.filename || 'qr-business-card.svg';
  
  // Convert SVG string to blob and download
  const blob = new Blob([svgString], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Clean up
  URL.revokeObjectURL(url);
}

/**
 * Exports QR code as PDF file
 */
export async function exportAsPDF(
  dataUri: string,
  options?: ExportOptions
): Promise<void> {
  if (typeof document === 'undefined') {
    throw new Error('PDF export is only available in browser environment');
  }

  const filename = options?.filename || 'qr-business-card.pdf';
  const quality = options?.quality || 0.95;

  // Load image from data URI
  const img = new Image();
  img.crossOrigin = 'anonymous';
  
  return new Promise((resolve, reject) => {
    img.onload = () => {
      try {
        // Create PDF
        const pdf = new jsPDF({
          unit: 'px',
          format: [img.width, img.height]
        });
        
        // Add image to PDF
        pdf.addImage(dataUri, 'PNG', 0, 0, img.width, img.height, undefined, 'FAST');
        
        // Save PDF
        pdf.save(filename);
        resolve();
      } catch (error) {
        reject(new Error(`Failed to create PDF: ${error}`));
      }
    };
    
    img.onerror = () => {
      reject(new Error('Failed to load image for PDF export'));
    };
    
    img.src = dataUri;
  });
}

/**
 * Gets data URI from SVG string
 */
export function svgToDataURI(svgString: string): string {
  const encoded = encodeURIComponent(svgString);
  return `data:image/svg+xml;charset=utf-8,${encoded}`;
}

