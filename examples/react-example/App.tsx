import React, { useState } from 'react';
import { QRBusinessCard, BusinessCardData, QRCodeOptions } from 'qr-business-card-generator';

/**
 * React Example Component for QR Business Card Generator
 * 
 * This example demonstrates how to use the library in a React application
 */
const App: React.FC = () => {
  const [formData, setFormData] = useState<BusinessCardData>({
    firstName: '',
    lastName: '',
    organization: '',
    jobTitle: '',
    email: '',
    phone: '',
    website: '',
    social: {}
  });

  const [qrCode, setQrCode] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generator = new QRBusinessCard();

  const handleInputChange = (field: keyof BusinessCardData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSocialChange = (platform: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      social: {
        ...prev.social,
        [platform]: value || undefined
      }
    }));
  };

  const handleGenerate = async () => {
    if (!formData.firstName.trim()) {
      setError('First name is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const options: QRCodeOptions = {
        size: 400,
        errorCorrectionLevel: 'H',
        // Optionally add logo:
        // logo: {
        //   url: 'https://example.com/logo.png',
        //   size: 80
        // },
        // customColors: {
        //   foreground: '#000000',
        //   background: '#FFFFFF'
        // }
      };

      const generatedQR = await generator.generate(formData, options);
      setQrCode(generatedQR);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate QR code');
    } finally {
      setLoading(false);
    }
  };

  const handleExportPNG = () => {
    if (!qrCode) return;
    generator.exportAsPNG(qrCode, 'business-card.png');
  };

  const handleExportPDF = async () => {
    if (!qrCode) return;
    try {
      await generator.exportAsPDF(qrCode, 'business-card.pdf');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export PDF');
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>QR Business Card Generator - React Example</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
        <div>
          <label>First Name *</label>
          <input
            type="text"
            value={formData.firstName}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
        <div>
          <label>Last Name</label>
          <input
            type="text"
            value={formData.lastName || ''}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
        <div>
          <label>Organization</label>
          <input
            type="text"
            value={formData.organization || ''}
            onChange={(e) => handleInputChange('organization', e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
        <div>
          <label>Job Title</label>
          <input
            type="text"
            value={formData.jobTitle || ''}
            onChange={(e) => handleInputChange('jobTitle', e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label>Email</label>
        <input
          type="email"
          value={formData.email || ''}
          onChange={(e) => handleInputChange('email', e.target.value)}
          style={{ width: '100%', padding: '8px', marginTop: '5px' }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
        <div>
          <label>Phone</label>
          <input
            type="tel"
            value={formData.phone || ''}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
        <div>
          <label>Website</label>
          <input
            type="url"
            value={formData.website || ''}
            onChange={(e) => handleInputChange('website', e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label>Social Media</label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '5px' }}>
          <input
            type="text"
            placeholder="LinkedIn"
            value={formData.social?.linkedin || ''}
            onChange={(e) => handleSocialChange('linkedin', e.target.value)}
            style={{ padding: '8px' }}
          />
          <input
            type="text"
            placeholder="GitHub"
            value={formData.social?.github || ''}
            onChange={(e) => handleSocialChange('github', e.target.value)}
            style={{ padding: '8px' }}
          />
          <input
            type="text"
            placeholder="Twitter"
            value={formData.social?.twitter || ''}
            onChange={(e) => handleSocialChange('twitter', e.target.value)}
            style={{ padding: '8px' }}
          />
          <input
            type="text"
            placeholder="Instagram"
            value={formData.social?.instagram || ''}
            onChange={(e) => handleSocialChange('instagram', e.target.value)}
            style={{ padding: '8px' }}
          />
        </div>
      </div>

      <button
        onClick={handleGenerate}
        disabled={loading}
        style={{
          padding: '12px 24px',
          fontSize: '16px',
          backgroundColor: '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: loading ? 'not-allowed' : 'pointer',
          width: '100%',
          marginBottom: '20px'
        }}
      >
        {loading ? 'Generating...' : 'Generate QR Code'}
      </button>

      {error && (
        <div style={{ color: 'red', marginBottom: '15px' }}>
          {error}
        </div>
      )}

      {qrCode && (
        <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
          <h3>QR Code Preview</h3>
          <img
            src={qrCode}
            alt="QR Code Business Card"
            style={{ maxWidth: '100%', margin: '20px 0', borderRadius: '8px' }}
          />
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <button
              onClick={handleExportPNG}
              style={{
                padding: '10px 20px',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Download PNG
            </button>
            <button
              onClick={handleExportPDF}
              style={{
                padding: '10px 20px',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Download PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;

