function doPost(e) {
  // Set CORS headers for the preflight request
  var headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json'
  };

  try {
    // Get the spreadsheet and sheet
    var spreadsheetId = "YOUR_SPREADSHEET_ID"; // Replace with your spreadsheet ID
    var sheet = SpreadsheetApp.openById(spreadsheetId).getActiveSheet();
    
    // Parse the incoming data
    var data = JSON.parse(e.postData.contents);
    
    // Get current timestamp
    var timestamp = new Date().toLocaleString();
    
    // Prepare the row data
    var rowData = [
      timestamp,
      data.name || '',
      data.email || '',
      data.phone || '',
      data.service || '',
      data.budget || '',
      data.message || ''
    ];
    
    // Append the data to the sheet
    sheet.appendRow(rowData);
    
    // Return success response
    return ContentService.createTextOutput(JSON.stringify({
      "success": true,
      "message": "Data successfully recorded"
    }))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeaders(headers);
    
  } catch (error) {
    // Return error response
    return ContentService.createTextOutput(JSON.stringify({
      "success": false,
      "message": error.toString()
    }))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeaders(headers);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    "success": true,
    "message": "Service is running"
  }))
  .setMimeType(ContentService.MimeType.JSON);
}

function doOptions(e) {
  var headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400'
  };
  
  return ContentService.createTextOutput('')
    .setMimeType(ContentService.MimeType.JSON)
    .setHeaders(headers);
}
