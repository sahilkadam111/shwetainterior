function doPost(e) {
  // Set CORS headers
  var headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json'
  };

  try {
    // Open the spreadsheet - Replace this with your spreadsheet ID
    var spreadsheetId = "YOUR_SPREADSHEET_ID"; // Get this from your spreadsheet URL
    var sheet = SpreadsheetApp.openById(spreadsheetId).getActiveSheet();
    
    // Get the POST data
    var postData = e.postData.contents;
    var data = JSON.parse(postData);
    
    // Get current timestamp in IST (Indian Standard Time)
    var timestamp = Utilities.formatDate(new Date(), "Asia/Kolkata", "MM/dd/yyyy HH:mm:ss");
    
    // Create row data
    var rowData = [
      timestamp,
      data.name || '',
      data.email || '',
      data.phone || '',
      data.service || '',
      data.budget || '',
      data.message || ''
    ];
    
    // Append data to sheet
    sheet.appendRow(rowData);
    
    // Return success response
    var response = {
      "success": true,
      "message": "Data successfully recorded",
      "timestamp": timestamp
    };
    
    return ContentService.createTextOutput(JSON.stringify(response))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders(headers);
      
  } catch (error) {
    // Log the error for debugging
    Logger.log("Error: " + error.toString());
    Logger.log("Stack: " + error.stack);
    
    // Return error response
    var errorResponse = {
      "success": false,
      "message": "Error: " + error.toString()
    };
    
    return ContentService.createTextOutput(JSON.stringify(errorResponse))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders(headers);
  }
}

function doGet(e) {
  // Handle GET requests - useful for testing if the service is up
  var response = {
    "success": true,
    "message": "Service is running",
    "timestamp": new Date().toISOString()
  };
  
  return ContentService.createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}

function doOptions(e) {
  // Handle OPTIONS requests (for CORS)
  var headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400'
  };
  
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.JSON)
    .setHeaders(headers);
}
