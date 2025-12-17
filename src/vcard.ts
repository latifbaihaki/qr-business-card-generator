import { BusinessCardData } from './types';

/**
 * Escapes special characters in vCard field values
 */
function escapeVCardValue(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;')
    .replace(/\n/g, '\\n');
}

/**
 * Formats phone number for vCard
 */
function formatPhone(phone?: string): string {
  if (!phone) return '';
  // Remove all non-digit characters except +
  return phone.replace(/[^\d+]/g, '');
}

/**
 * Formats URL for vCard (adds protocol if missing)
 */
function formatURL(url?: string): string {
  if (!url) return '';
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return `https://${url}`;
  }
  return url;
}

/**
 * Generates vCard 3.0 format string from business card data
 */
export function generateVCard(data: BusinessCardData): string {
  const lines: string[] = [];
  
  // vCard header
  lines.push('BEGIN:VCARD');
  lines.push('VERSION:3.0');
  
  // Name
  const fullName = [data.firstName, data.lastName].filter(Boolean).join(' ');
  const nameParts = [
    data.lastName || '',
    data.firstName || '',
    '', // additional names
    '', // prefixes
    ''  // suffixes
  ].map(escapeVCardValue);
  
  lines.push(`N:${nameParts.join(';')}`);
  lines.push(`FN:${escapeVCardValue(fullName)}`);
  
  // Organization
  if (data.organization) {
    lines.push(`ORG:${escapeVCardValue(data.organization)}`);
  }
  
  // Job Title
  if (data.jobTitle) {
    lines.push(`TITLE:${escapeVCardValue(data.jobTitle)}`);
  }
  
  // Email
  if (data.email) {
    lines.push(`EMAIL;TYPE=INTERNET:${escapeVCardValue(data.email)}`);
  }
  
  // Phone numbers
  if (data.phone) {
    lines.push(`TEL;TYPE=WORK,VOICE:${formatPhone(data.phone)}`);
  }
  if (data.mobile) {
    lines.push(`TEL;TYPE=CELL:${formatPhone(data.mobile)}`);
  }
  
  // Website/URL
  if (data.website) {
    lines.push(`URL:${formatURL(data.website)}`);
  }
  
  // Address
  if (data.address || data.city || data.state || data.zipCode || data.country) {
    const addressParts = [
      '', // post office box
      '', // extended address
      data.address || '', // street
      data.city || '', // city
      data.state || '', // state
      data.zipCode || '', // postal code
      data.country || '' // country
    ].map(escapeVCardValue);
    
    lines.push(`ADR;TYPE=WORK:${addressParts.join(';')}`);
  }
  
  // Social media links as URL fields
  if (data.social) {
    if (data.social.linkedin) {
      lines.push(`URL;TYPE=LINKEDIN:${formatURL(data.social.linkedin)}`);
    }
    if (data.social.twitter) {
      lines.push(`URL;TYPE=TWITTER:${formatURL(data.social.twitter)}`);
    }
    if (data.social.github) {
      lines.push(`URL;TYPE=GITHUB:${formatURL(data.social.github)}`);
    }
    if (data.social.instagram) {
      lines.push(`URL;TYPE=INSTAGRAM:${formatURL(data.social.instagram)}`);
    }
    if (data.social.facebook) {
      lines.push(`URL;TYPE=FACEBOOK:${formatURL(data.social.facebook)}`);
    }
    if (data.social.youtube) {
      lines.push(`URL;TYPE=YOUTUBE:${formatURL(data.social.youtube)}`);
    }
  }
  
  // Notes
  if (data.notes) {
    lines.push(`NOTE:${escapeVCardValue(data.notes)}`);
  }
  
  // vCard footer
  lines.push('END:VCARD');
  
  return lines.join('\r\n');
}

