function doPost(e) {
  // Set CORS headers for all responses
  var headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS, PUT, DELETE",
    "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
    "Access-Control-Max-Age": "3600",
    "Content-Type": "application/json"
  };

  try {
    // Log the incoming request for debugging
    Logger.log("Received POST request");
    Logger.log("Request data: " + JSON.stringify(e.postData));

    // Parse the incoming data
    var postData = e.postData.contents;
    var data = JSON.parse(postData);
    
    // Get the active spreadsheet
    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = spreadsheet.getActiveSheet();
    
    // Get current timestamp in IST
    var timestamp = Utilities.formatDate(new Date(), "Asia/Kolkata", "MM/dd/yyyy HH:mm:ss");
    
    // Prepare the row data
    var rowData = [
      timestamp,
      data.name || "",
      data.email || "",
      data.phone || "",
      data.service || "",
      data.budget || "",
      data.message || ""
    ];
    
    // Append the data to the sheet
    sheet.appendRow(rowData);
    Logger.log("Data successfully appended to sheet");
    
    // Return success response
    var response = {
      success: true,
      message: "Form submitted successfully",
      timestamp: timestamp,
      data: rowData
    };
    
    return ContentService.createTextOutput(JSON.stringify(response))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders(headers);
      
  } catch (error) {
    // Log any errors
    Logger.log("Error in doPost: " + error.toString());
    Logger.log("Stack: " + error.stack);
    
    // Return error response
    var errorResponse = {
      success: false,
      message: "Error processing form submission: " + error.toString()
    };
    
    return ContentService.createTextOutput(JSON.stringify(errorResponse))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders(headers);
  }
}

function doGet(e) {
  var headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS, PUT, DELETE",
    "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
    "Content-Type": "application/json"
  };

  var response = {
    success: true,
    message: "Service is running",
    timestamp: new Date().toISOString()
  };
  
  return ContentService.createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeaders(headers);
}

function doOptions(e) {
  var headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS, PUT, DELETE",
    "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
    "Access-Control-Max-Age": "3600"
  };
  
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.JSON)
    .setHeaders(headers);
}

// Test function to verify the script is working
function testScript() {
  var testData = {
    name: "Test User",
    email: "test@example.com",
    phone: "1234567890",
    service: "Test Service",
    budget: "Test Budget",
    message: "Test Message"
  };
  
  var testEvent = {
    postData: {
      contents: JSON.stringify(testData)
    }
  };
  
  var result = doPost(testEvent);
  Logger.log("Test result: " + result.getContent());
}
