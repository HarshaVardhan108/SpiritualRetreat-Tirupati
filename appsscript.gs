function doPost(e) {
  try {
    // Get the data from the form submission - handle both parameter and postData
    const data = e.parameter || (e.postData && e.postData.contents ? JSON.parse(e.postData.contents) : {});

    // Convert to URLSearchParams format if it's JSON
    const params = new URLSearchParams();
    for (const key in data) {
      params.append(key, data[key]);
    }
    
    // Log the received data for debugging
    console.log('Received data:', data);
    
    // Open or create the spreadsheet (replace with your Google Sheet ID)
    // Use a new spreadsheet for demo - replace with your Sheet ID
    let ss;
    try {
      ss = SpreadsheetApp.openById('YOUR_SPREADSHEET_ID_HERE');
    } catch (err) {
      ss = SpreadsheetApp.create('Spiritual Retreat Registrations');
      console.log('New spreadsheet created:', ss.getUrl());
    }
    const sheet = ss.getActiveSheet();
    
    // Add headers if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Name', 'Email', 'WhatsApp', 'City', 'Status', 'State', 'Queries']);
    }
    
    // Add the new row with timestamp
    const timestamp = new Date();
    sheet.appendRow([
      timestamp,
      data.name || '',
      data.email || '',
      data.whatsapp || '',
      data.city || '',
      data.status || '',
      data.state || '',
      data.queries || ''
    ]);
    
    console.log('Data added to sheet successfully');
    
    return ContentService
      .createTextOutput('SUCCESS')
      .setMimeType(ContentService.MimeType.TEXT);
      
  } catch (error) {
    console.error('Error:', error);
    return ContentService
      .createTextOutput(JSON.stringify({result: 'error', error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function setup() {
  // Create a new spreadsheet if needed
  const ss = SpreadsheetApp.create('Spiritual Retreat Registrations');
  console.log('Spreadsheet created: ' + ss.getUrl());
  console.log('Sheet ID: ' + ss.getId());
  
  // Add headers
  const sheet = ss.getActiveSheet();
  sheet.getRange(1, 1, 1, 8).setValues([['Timestamp', 'Name', 'Email', 'WhatsApp', 'City', 'Status', 'State', 'Queries']]);
  
  console.log('Headers added. Deploy as web app now.');
}
