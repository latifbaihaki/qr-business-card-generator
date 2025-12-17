// Note: In a real implementation, you would import from the built package
// import { QRBusinessCard } from 'qr-business-card-generator';

// For this example, we'll assume the library is available globally
// or bundled with the example

let currentQRCode = null;
let generator = null;

// Initialize generator
// In real usage: import { QRBusinessCard } from 'qr-business-card-generator';
// generator = new QRBusinessCard();

// For demo purposes, this would be replaced with actual import
async function initGenerator() {
    // This is a placeholder - in real usage, import the package
    // For now, we'll show the structure
    console.log('Initialize QRBusinessCard generator here');
    // generator = new QRBusinessCard();
}

document.getElementById('businessCardForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Collect form data
    const data = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        organization: document.getElementById('organization').value,
        jobTitle: document.getElementById('jobTitle').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        mobile: document.getElementById('mobile').value,
        website: document.getElementById('website').value,
        social: {
            linkedin: document.getElementById('linkedin').value,
            github: document.getElementById('github').value,
            twitter: document.getElementById('twitter').value,
            instagram: document.getElementById('instagram').value
        }
    };

    // Filter out empty social links
    Object.keys(data.social).forEach(key => {
        if (!data.social[key]) delete data.social[key];
    });

    try {
        // Generate QR code
        // const qrCode = await generator.generate(data, {
        //     size: 400,
        //     errorCorrectionLevel: 'H'
        // });
        
        // For demo - this would be actual generation
        // currentQRCode = qrCode;
        
        // Display QR code
        // const img = document.createElement('img');
        // img.src = qrCode;
        // document.getElementById('qrImage').innerHTML = '';
        // document.getElementById('qrImage').appendChild(img);
        // document.getElementById('qrPreview').style.display = 'block';
        
        alert('In production, this would generate the QR code. Make sure to import and use the QRBusinessCard class from the package.');
    } catch (error) {
        console.error('Error generating QR code:', error);
        alert('Error generating QR code: ' + error.message);
    }
});

async function exportPNG() {
    if (!currentQRCode) {
        alert('Please generate a QR code first');
        return;
    }
    
    try {
        // generator.exportAsPNG(currentQRCode, 'business-card.png');
        alert('In production, this would download the PNG file.');
    } catch (error) {
        console.error('Error exporting PNG:', error);
        alert('Error exporting PNG: ' + error.message);
    }
}

async function exportPDF() {
    if (!currentQRCode) {
        alert('Please generate a QR code first');
        return;
    }
    
    try {
        // await generator.exportAsPDF(currentQRCode, 'business-card.pdf');
        alert('In production, this would download the PDF file.');
    } catch (error) {
        console.error('Error exporting PDF:', error);
        alert('Error exporting PDF: ' + error.message);
    }
}

// Initialize on load
initGenerator();

