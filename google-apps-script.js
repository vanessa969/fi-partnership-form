/**
 * Fi Partnership Form — Google Apps Script
 *
 * SETUP:
 * 1. Create a new Google Sheet
 * 2. Go to Extensions > Apps Script
 * 3. Paste this entire file into the script editor
 * 4. Click Deploy > New deployment
 * 5. Select "Web app" as the type
 * 6. Set "Execute as" to your account
 * 7. Set "Who has access" to "Anyone"
 * 8. Click Deploy and copy the web app URL
 * 9. Paste the URL into index.html where it says YOUR_GOOGLE_APPS_SCRIPT_URL_HERE
 */

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);

    // Set up headers on first submission if sheet is empty
    if (sheet.getLastRow() === 0) {
      const headers = [
        'Timestamp',
        'Full Name',
        'Email',
        'Phone',
        'Business Name',
        'Website',
        'Partner Type',
        // Vet fields
        'Clinic Name',
        'Vet Count',
        'Vet Interest',
        // Retail fields
        'Store Name',
        'Location Count',
        'Retail Channel',
        // Wholesale fields
        'Distributor Name',
        'Monthly Volume',
        'Territories',
        // Influencer fields
        'Social Handle',
        'Platform',
        'Follower Count',
        // Other fields
        'Partner Description',
        // Common closing
        'Looking For',
        'Additional Notes',
        'Submitted At (UTC)',
      ];
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    }

    // Append the row
    const row = [
      new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }),
      data.fullName || '',
      data.email || '',
      data.phone || '',
      data.businessName || '',
      data.website || '',
      data.partnerType || '',
      // Vet
      data.clinicName || '',
      data.vetCount || '',
      data.vetInterest || '',
      // Retail
      data.storeName || '',
      data.locationCount || '',
      data.retailChannel || '',
      // Wholesale
      data.distributorName || '',
      data.monthlyVolume || '',
      data.territories || '',
      // Influencer
      data.socialHandle || '',
      data.platform || '',
      data.followerCount || '',
      // Other
      data.partnerDescription || '',
      // Common
      data.lookingFor || '',
      data.notes || '',
      data.submittedAt || '',
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Required for Apps Script web app — handles GET requests with a simple message
function doGet() {
  return ContentService
    .createTextOutput('Fi Partnership Form endpoint is active.')
    .setMimeType(ContentService.MimeType.TEXT);
}
