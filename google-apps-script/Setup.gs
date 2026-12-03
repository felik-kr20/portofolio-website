/**
 * Setup.gs — Inisialisasi Google Spreadsheet
 * Buat semua sheet dan header secara otomatis jika belum ada
 *
 * Jalankan fungsi initializeSheets() sekali dari Apps Script editor
 * atau panggil via GET ?action=initSheets
 */

var Setup = (function () {

  var SHEET_CONFIGS = [
    {
      name: 'page_views',
      headers: ['id', 'date', 'env', 'count', 'updated_at']
    },
    {
      name: 'contact_clicks',
      headers: ['id', 'date', 'env', 'email', 'whatsapp', 'address', 'instagram', 'linkedin', 'updated_at']
    },
    {
      name: 'site_settings',
      headers: ['key', 'value', 'updated_at']
    },
    {
      name: 'cv_requests',
      headers: ['id', 'nama', 'company', 'email', 'whatsapp', 'env', 'created_at']
    }
  ];

  function initializeSheets() {
    try {
      var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
      var created = [];
      var existing = [];

      SHEET_CONFIGS.forEach(function (config) {
        var sheet = ss.getSheetByName(config.name);

        if (!sheet) {
          // Buat sheet baru
          sheet = ss.insertSheet(config.name);
          sheet.getRange(1, 1, 1, config.headers.length).setValues([config.headers]);

          // Format header: bold, background abu-abu
          var headerRange = sheet.getRange(1, 1, 1, config.headers.length);
          headerRange.setFontWeight('bold');
          headerRange.setBackground('#f3f4f6');

          // Freeze baris pertama (header)
          sheet.setFrozenRows(1);

          created.push(config.name);
        } else {
          // Sheet sudah ada — pastikan header baris 1 sudah benar
          var existingHeaders = sheet.getRange(1, 1, 1, config.headers.length).getValues()[0];
          var allMatch = config.headers.every(function (h, i) { return existingHeaders[i] === h; });
          if (!allMatch) {
            sheet.getRange(1, 1, 1, config.headers.length).setValues([config.headers]);
          }
          existing.push(config.name);
        }
      });

      // Tambah default setting jika site_settings masih kosong
      var settingsSheet = ss.getSheetByName('site_settings');
      if (settingsSheet && settingsSheet.getLastRow() <= 1) {
        settingsSheet.appendRow(['open_to_opportunities', 'true', new Date().toISOString()]);
      }

      return jsonResponse({
        success: true,
        message: 'Initialization complete',
        created: created,
        existing: existing
      });
    } catch (err) {
      return jsonResponse({ success: false, error: 'Setup failed: ' + err.message });
    }
  }

  return { initializeSheets: initializeSheets };
})();
