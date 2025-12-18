function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var doc = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = doc.getSheetByName('Responses');
    
    // Create sheet if it doesn't exist
    if (!sheet) {
      sheet = doc.insertSheet('Responses');
      sheet.appendRow(['Timestamp', 'Registration ID', 'Name', 'Email', 'Phone', 'Batch/Subject', 'Category', 'Sender Details', 'Receipt URL', 'CNIC URL']);
    }

    // Get Data
    var data = JSON.parse(e.postData.contents);
    var timestamp = new Date();
    var id = 'GIKI-' + new Date().getFullYear() + '-' + ('0000' + (sheet.getLastRow())).slice(-4); // Custom ID: GIKI-2025-0001
    
    // Handle File Uploads (Receipt & CNIC)
    var receiptUrl = "";
    if (data.file) {
       receiptUrl = uploadFileToDrive(data.file, data.fileName, data.mimeType, "Receipts", data.name);
    }
    
    var cnicUrl = "";
    if (data.cnicFile) {
       cnicUrl = uploadFileToDrive(data.cnicFile, data.cnicFileName, data.cnicMimeType, "CNICs", data.name);
    }

    // Append to Sheet
    sheet.appendRow([
      timestamp,
      id,
      data.name,
      data.email,
      data.phone,
      data.batch,
      data.type,
      data.senderDetails,
      receiptUrl,
      cnicUrl
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'success', 'id': id }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (e) {
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'error', 'message': e.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Helper function to save base64 file to Drive
function uploadFileToDrive(base64Data, fileName, mimeType, folderName, personName) {
  try {
    var folders = DriveApp.getFoldersByName(folderName);
    var folder;
    
    if (folders.hasNext()) {
      folder = folders.next();
    } else {
      folder = DriveApp.createFolder(folderName);
    }
    
    var decoded = Utilities.base64Decode(base64Data);
    var blob = Utilities.newBlob(decoded, mimeType, personName + "_" + fileName);
    var file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    
    return file.getUrl();
  } catch (e) {
    return "Error uploading: " + e.toString();
  }
}
