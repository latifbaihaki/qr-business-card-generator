import { QRCodeOptions, LogoOptions } from './types';

/**
 * Loads image from URL or data URI
 */
function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Creates a canvas element (works in browser and Node.js with canvas package)
 */
function createCanvas(width: number, height: number): HTMLCanvasElement {
  if (typeof document !== 'undefined') {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    return canvas;
  }
  
  // For Node.js environment, would need node-canvas
  // For now, throw error if not in browser
  throw new Error('Canvas creation is only supported in browser environment');
}

/**
 * Draws logo on center of QR code canvas
 */
async function drawLogoOnCanvas(
  canvas: HTMLCanvasElement,
  logoOptions: LogoOptions,
  qrSize: number
): Promise<void> {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not get canvas context');
  }

  const logoSize = logoOptions.size || Math.floor(qrSize * 0.2);
  const margin = logoOptions.margin || 10;
  
  try {
    const logoImg = await loadImage(logoOptions.url);
    
    // Calculate position to center the logo
    const x = (qrSize - logoSize) / 2;
    const y = (qrSize - logoSize) / 2;
    
    // Draw white background square for logo
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x - margin, y - margin, logoSize + margin * 2, logoSize + margin * 2);
    
    // Draw logo
    ctx.drawImage(logoImg, x, y, logoSize, logoSize);
  } catch (error) {
    throw new Error(`Failed to load logo image: ${error}`);
  }
}

/**
 * Adds logo overlay to QR code data URI (PNG)
 */
export async function addLogoToQRCode(
  qrDataUri: string,
  logoOptions: LogoOptions,
  qrSize: number
): Promise<string> {
  // Create canvas from QR code image
  const qrImg = await loadImage(qrDataUri);
  const canvas = createCanvas(qrSize, qrSize);
  const ctx = canvas.getContext('2d');
  
  if (!ctx) {
    throw new Error('Could not get canvas context');
  }
  
  // Draw QR code on canvas
  ctx.drawImage(qrImg, 0, 0, qrSize, qrSize);
  
  // Draw logo on top
  await drawLogoOnCanvas(canvas, logoOptions, qrSize);
  
  // Return as data URI
  return canvas.toDataURL('image/png');
}

/**
 * Validates and prepares QR code options with customizations
 */
export function prepareQRCodeOptions(options?: QRCodeOptions): QRCodeOptions {
  if (!options) {
    return {};
  }

  const preparedOptions: QRCodeOptions = { ...options };

  // Validate error correction level for logo
  if (options.logo && !preparedOptions.errorCorrectionLevel) {
    preparedOptions.errorCorrectionLevel = 'H'; // High error correction needed for logo
  }

  // Validate logo size
  if (options.logo && options.size) {
    const maxLogoSize = options.size * 0.3; // Logo shouldn't be more than 30% of QR size
    if (options.logo.size && options.logo.size > maxLogoSize) {
      preparedOptions.logo = {
        ...options.logo,
        size: Math.floor(maxLogoSize)
      };
    }
  }

  return preparedOptions;
}

/**
 * Checks if logo customization is needed
 */
export function needsLogoCustomization(options?: QRCodeOptions): boolean {
  return !!(options?.logo?.url);
}

