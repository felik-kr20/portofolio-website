/**
 * Code.gs — Entry point utama Google Apps Script
 * Semua request HTTP masuk ke sini, lalu di-dispatch ke Router.gs
 */

// ─── Konfigurasi ──────────────────────────────────────────────────────────────

var SPREADSHEET_ID = '1mPgK0gYGo_IXXo2kFlKaaw5SE9AIRJnEPzIXXC2rLoc';

// ─── Top-level wrapper untuk dijalankan manual dari editor ───────────────────

/**
 * Jalankan fungsi ini dari Apps Script editor untuk inisialisasi sheet.
 * Pilih "initializeSheets" dari dropdown lalu klik Run.
 */
function initializeSheets() {
  var result = Setup.initializeSheets();
  Logger.log(result.getContent());
}

// ─── Entry Points ─────────────────────────────────────────────────────────────

/**
 * Menangani HTTP GET request
 * Query param: action=<nama_action>&...params
 */
function doGet(e) {
  try {
    var action = (e && e.parameter && e.parameter.action) ? e.parameter.action : '';
    var params = (e && e.parameter) ? e.parameter : {};
    return Router.handleGet(action, params);
  } catch (err) {
    return jsonResponse({ success: false, error: 'Internal server error: ' + err.message }, 500);
  }
}

/**
 * Menangani HTTP POST request
 * Body JSON: { action: "...", ...data }
 */
function doPost(e) {
  try {
    var body = {};
    if (e && e.postData && e.postData.contents) {
      try {
        body = JSON.parse(e.postData.contents);
      } catch (parseErr) {
        return jsonResponse({ success: false, error: 'Invalid JSON body' }, 400);
      }
    }
    var action = body.action || '';
    return Router.handlePost(action, body);
  } catch (err) {
    return jsonResponse({ success: false, error: 'Internal server error: ' + err.message }, 500);
  }
}

/**
 * Helper: membuat ContentService response dengan JSON
 */
function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
