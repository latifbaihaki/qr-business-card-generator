import { BusinessCardData, QRCodeOptions } from './types';
import { generateVCard } from './vcard';
import { generateQRCode } from './qr-generator';
import { addLogoToQRCode, prepareQRCodeOptions, needsLogoCustomization } from './customizer';
import { exportAsPNG, exportAsSVG, exportAsPDF } from './exporter';

/**
 * QR Business Card Generator
 * 
 * Generate QR code business cards with vCard support, custom design, and multiple export formats.
 * 
 * @example
 * ```typescript
 * const generator = new QRBusinessCard();
 * const data = {
 *   firstName: 'John',
 *   lastName: 'Doe',
 *   email: 'john@example.com',
 *   phone: '+1234567890'
 * };
 * 
 * const qrCode = await generator.generate(data, {
 *   size: 400,
 *   logo: { url: 'https://example.com/logo.png' }
 * });
 * 
 * generator.exportAsPNG(qrCode, 'my-card.png');
 * ```
 */
export class QRBusinessCard {
  /**
   * Generates vCard string from business card data
   * 
   * @param data - Business card data
   * @returns vCard format string
   */
  generateVCard(data: BusinessCardData): string {
    return generateVCard(data);
  }

  /**
   * Generates QR code from business card data
   * 
   * @param data - Business card data
   * @param options - QR code generation options (size, colors, logo, etc.)
   * @returns Promise that resolves to QR code data URI (PNG) or SVG string
   */
  async generate(
    data: BusinessCardData,
    options?: QRCodeOptions
  ): Promise<string> {
    // Generate vCard string
    const vCardString = generateVCard(data);
    
    // Prepare options with defaults and validations
    const preparedOptions = prepareQRCodeOptions(options);
    
    // Generate QR code
    let qrCode = await generateQRCode(vCardString, preparedOptions);
    
    // Add logo if specified (only for PNG format)
    if (needsLogoCustomization(preparedOptions) && preparedOptions.type !== 'image/svg+xml') {
      const qrSize = preparedOptions.size || 400;
      qrCode = await addLogoToQRCode(qrCode, preparedOptions.logo!, qrSize);
    }
    
    return qrCode;
  }

  /**
   * Generates QR code as PNG format
   * 
   * @param data - Business card data
   * @param options - QR code generation options
   * @returns Promise that resolves to PNG data URI
   */
  async generatePNG(
    data: BusinessCardData,
    options?: QRCodeOptions
  ): Promise<string> {
    const optionsWithPNG: QRCodeOptions = { ...options, type: 'image/png' };
    return this.generate(data, optionsWithPNG);
  }

  /**
   * Generates QR code as SVG format
   * 
   * @param data - Business card data
   * @param options - QR code generation options
   * @returns Promise that resolves to SVG string
   */
  async generateSVG(
    data: BusinessCardData,
    options?: QRCodeOptions
  ): Promise<string> {
    const optionsWithSVG: QRCodeOptions = { ...options, type: 'image/svg+xml' };
    return this.generate(data, optionsWithSVG);
  }

  /**
   * Exports QR code as PNG file (downloads in browser)
   * 
   * @param dataUri - QR code data URI or SVG string
   * @param filename - Optional filename (default: 'qr-business-card.png')
   */
  exportAsPNG(dataUri: string, filename?: string): void {
    exportAsPNG(dataUri, { filename });
  }

  /**
   * Exports QR code as SVG file (downloads in browser)
   * 
   * @param svgString - SVG string
   * @param filename - Optional filename (default: 'qr-business-card.svg')
   */
  exportAsSVG(svgString: string, filename?: string): void {
    exportAsSVG(svgString, { filename });
  }

  /**
   * Exports QR code as PDF file (downloads in browser)
   * 
   * @param dataUri - QR code data URI
   * @param filename - Optional filename (default: 'qr-business-card.pdf')
   */
  async exportAsPDF(dataUri: string, filename?: string): Promise<void> {
    return exportAsPDF(dataUri, { filename });
  }
}

// Export types
export * from './types';

// Export singleton instance for convenience
export const qrBusinessCard = new QRBusinessCard();

// Default export
export default QRBusinessCard;

