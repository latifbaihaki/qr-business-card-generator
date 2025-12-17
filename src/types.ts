/**
 * Social media links for business card
 */
export interface SocialLinks {
  linkedin?: string;
  twitter?: string;
  instagram?: string;
  github?: string;
  facebook?: string;
  youtube?: string;
}

/**
 * Business card data structure
 */
export interface BusinessCardData {
  firstName: string;
  lastName?: string;
  organization?: string;
  jobTitle?: string;
  email?: string;
  phone?: string;
  mobile?: string;
  website?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  social?: SocialLinks;
  notes?: string;
}

/**
 * Custom colors for QR code
 */
export interface CustomColors {
  foreground?: string;
  background?: string;
}

/**
 * Logo options for QR code
 */
export interface LogoOptions {
  url: string;
  size?: number;
  margin?: number;
}

/**
 * QR code generation options
 */
export interface QRCodeOptions {
  size?: number;
  margin?: number;
  errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H';
  customColors?: CustomColors;
  logo?: LogoOptions;
  type?: 'image/png' | 'image/svg+xml';
}

/**
 * Export options for different formats
 */
export interface ExportOptions {
  filename?: string;
  quality?: number; // For PNG/PDF (0-1)
}

