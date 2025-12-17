import QRCode from 'qrcode';
import { QRCodeOptions } from './types';

/**
 * Default QR code options
 */
const DEFAULT_OPTIONS: Required<Pick<QRCodeOptions, 'size' | 'margin' | 'errorCorrectionLevel'>> = {
  size: 400,
  margin: 4,
  errorCorrectionLevel: 'H' // High error correction for logo overlay
};

/**
 * Generates QR code as data URI (PNG format)
 */
export async function generateQRCodePNG(
  data: string,
  options?: QRCodeOptions
): Promise<string> {
  const size = options?.size || DEFAULT_OPTIONS.size;
  const margin = options?.margin || DEFAULT_OPTIONS.margin;
  const errorCorrectionLevel = options?.errorCorrectionLevel || DEFAULT_OPTIONS.errorCorrectionLevel;
  
  const qrOptions: QRCode.QRCodeToDataURLOptions = {
    width: size,
    margin,
    errorCorrectionLevel,
    color: {
      dark: options?.customColors?.foreground || '#000000',
      light: options?.customColors?.background || '#FFFFFF'
    },
    type: 'image/png'
  };

  return QRCode.toDataURL(data, qrOptions);
}

/**
 * Generates QR code as SVG string
 */
export async function generateQRCodeSVG(
  data: string,
  options?: QRCodeOptions
): Promise<string> {
  const size = options?.size || DEFAULT_OPTIONS.size;
  const margin = options?.margin || DEFAULT_OPTIONS.margin;
  const errorCorrectionLevel = options?.errorCorrectionLevel || DEFAULT_OPTIONS.errorCorrectionLevel;
  
  const qrOptions: QRCode.QRCodeToStringOptions = {
    width: size,
    margin,
    errorCorrectionLevel,
    color: {
      dark: options?.customColors?.foreground || '#000000',
      light: options?.customColors?.background || '#FFFFFF'
    },
    type: 'svg'
  };

  return QRCode.toString(data, qrOptions);
}

/**
 * Generates QR code based on type specified in options
 */
export async function generateQRCode(
  data: string,
  options?: QRCodeOptions
): Promise<string> {
  const type = options?.type || 'image/png';
  
  if (type === 'image/svg+xml') {
    return generateQRCodeSVG(data, options);
  }
  
  return generateQRCodePNG(data, options);
}

