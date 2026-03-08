function doGet(e) {
  var groupName = e.parameter.group || "General";
  
  // Time Validation: Sunday (0) and between 08:30 and 09:00
  var now = new Date();
  var day = now.getDay(); 
  var time = now.getHours() * 100 + now.getMinutes();
  
  // Set isOpen to true only on Sundays between 830 and 900
  var isOpen = (day === 0 && time >= 830 && time <= 900);
  
  var template = HtmlService.createTemplateFromFile('Index');
  template.groupName = groupName;
  template.isOpen = isOpen; 
  
  return template.evaluate()
      .setTitle("Church Check-in: " + groupName)
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function processForm(data) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Attendance");
  
  if (!sheet) {
    sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("Attendance");
    sheet.appendRow(["Timestamp", "Name", "Phone", "Email", "Address", "Group"]);
  }
  
  sheet.appendRow([
    new Date(), 
    data.name, 
    "'" + data.phone, 
    data.email,
    data.address,
    data.group
  ]);
  
  return "Success";
}