/**
 * Falcon Media Agency — Google Sheets CRM Web App Receiver
 * Deploy via Google Sheets -> Extensions -> Apps Script -> Deploy -> Web App
 * Set Execute as: "Me", Who has access: "Anyone".
 * Copy the Web App URL into GOOGLE_SHEETS_WEB_APP_URL in your server environment.
 */

const SHEET_HEADERS = [
  'Timestamp',
  'Full Name',
  'Email',
  'Phone',
  'Company Name',
  'Service Required',
  'Project Budget',
  'Project Details',
  'Lead Source',
];

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(SHEET_HEADERS);
    }

    const data = JSON.parse(e.postData.contents || '{}');

    sheet.appendRow([
      data['Timestamp'] || new Date().toISOString(),
      data['Full Name'] || data.full_name || '',
      data['Email'] || data.email || '',
      data['Phone'] || data.phone || '',
      data['Company Name'] || data.company_name || '',
      data['Service Required'] || data.service_required || '',
      data['Project Budget'] || data.project_budget || '',
      data['Project Details'] || data.project_details || '',
      data['Lead Source'] || data.lead_source || 'Falcon Media Agency Website',
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: 'success' })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
