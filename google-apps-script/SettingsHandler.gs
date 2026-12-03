/**
 * SettingsHandler.gs — Handler untuk tabel site_settings
 *
 * Skema sheet site_settings:
 * key | value | updated_at
 */

var SettingsHandler = (function () {

  var SHEET = 'site_settings';

  var DEFAULTS = {
    'open_to_opportunities': 'true'
  };

  function getSetting(params) {
    var key = params.key;
    if (!key) return jsonResponse({ success: false, error: 'key is required.' }, 400);

    try {
      var row = SheetHelper.findRowByColumn(SHEET, 'key', key);

      if (row) {
        return jsonResponse({ success: true, data: { key: key, value: String(row.data.value) } });
      }

      // Key tidak ada: insert default
      var defaultVal = DEFAULTS[key] !== undefined ? DEFAULTS[key] : 'false';

      var lock = LockService.getScriptLock();
      try { lock.waitLock(5000); } catch (e) { /* non-critical */ }
      try {
        var rowCheck = SheetHelper.findRowByColumn(SHEET, 'key', key);
        if (!rowCheck) {
          SheetHelper.insertRow(SHEET, { key: key, value: defaultVal, updated_at: SheetHelper.nowISO() });
        } else {
          defaultVal = String(rowCheck.data.value);
        }
      } finally {
        lock.releaseLock();
      }

      return jsonResponse({ success: true, data: { key: key, value: defaultVal } });
    } catch (err) {
      return jsonResponse({ success: false, error: err.message });
    }
  }

  function setSetting(body) {
    var check = Validation.validateSetting(body);
    if (!check.valid) return jsonResponse({ success: false, error: check.error }, 400);

    var key = String(body.key).trim();
    var value = String(body.value);

    var lock = LockService.getScriptLock();
    try {
      lock.waitLock(10000);
    } catch (e) {
      return jsonResponse({ success: false, error: 'Could not obtain lock. Try again.' }, 503);
    }

    try {
      var existing = SheetHelper.findRowByColumn(SHEET, 'key', key);

      if (existing) {
        SheetHelper.updateRow(SHEET, existing.rowIndex, {
          value: value,
          updated_at: SheetHelper.nowISO()
        });
      } else {
        SheetHelper.insertRow(SHEET, { key: key, value: value, updated_at: SheetHelper.nowISO() });
      }

      return jsonResponse({ success: true });
    } catch (err) {
      return jsonResponse({ success: false, error: err.message });
    } finally {
      lock.releaseLock();
    }
  }

  return {
    getSetting: getSetting,
    setSetting: setSetting
  };
})();
