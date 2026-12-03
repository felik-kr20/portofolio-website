/**
 * ContactClickHandler.gs — Handler untuk tabel contact_clicks
 *
 * Skema sheet contact_clicks:
 * id | date | env | email | whatsapp | address | instagram | linkedin | updated_at
 */

var ContactClickHandler = (function () {

  var SHEET = 'contact_clicks';
  var CLICK_COLUMNS = ['email', 'whatsapp', 'address', 'instagram', 'linkedin'];

  /**
   * POST action=recordClick
   * body: { type: 'email'|'whatsapp'|'address'|'instagram'|'linkedin', env: 'production'|'development' }
   *
   * Pola upsert harian: satu baris per kombinasi date+env.
   * Jika sudah ada → kolom type+1. Jika belum → INSERT baru.
   * Menggunakan LockService untuk mencegah race condition.
   */
  function recordClick(body) {
    var type = body.type;
    var env = body.env || 'production';

    var typeCheck = Validation.validateClickType(type);
    if (!typeCheck.valid) return jsonResponse({ success: false, error: typeCheck.error }, 400);

    var envCheck = Validation.validateEnv(env);
    if (!envCheck.valid) return jsonResponse({ success: false, error: envCheck.error }, 400);

    var lock = LockService.getScriptLock();
    try {
      lock.waitLock(10000);
    } catch (e) {
      return jsonResponse({ success: false, error: 'Could not obtain lock. Try again.' }, 503);
    }

    try {
      var date = SheetHelper.today();
      var existing = SheetHelper.findRowByTwoColumns(SHEET, 'date', date, 'env', env);

      if (existing) {
        // Update: kolom type + 1
        var currentVal = parseInt(existing.data[type], 10) || 0;
        var updates = { updated_at: SheetHelper.nowISO() };
        updates[type] = currentVal + 1;
        SheetHelper.updateRow(SHEET, existing.rowIndex, updates);
      } else {
        // Insert baru — gunakan insertRow agar urutan kolom sesuai header
        var newId = SheetHelper.generateNextId(SHEET);
        var rowData = {
          id: newId,
          date: date,
          env: env,
          email: type === 'email' ? 1 : 0,
          whatsapp: type === 'whatsapp' ? 1 : 0,
          address: type === 'address' ? 1 : 0,
          instagram: type === 'instagram' ? 1 : 0,
          linkedin: type === 'linkedin' ? 1 : 0,
          updated_at: SheetHelper.nowISO()
        };
        SheetHelper.insertRow(SHEET, rowData);
      }

      return jsonResponse({ success: true });
    } catch (err) {
      return jsonResponse({ success: false, error: err.message });
    } finally {
      lock.releaseLock();
    }
  }

  /**
   * GET action=getClicks&env=production&from=YYYY-MM-DD&to=YYYY-MM-DD
   * Mengembalikan array { date, email, whatsapp, address, instagram, linkedin }
   */
  function getClicks(params) {
    var env = params.env || 'production';
    var from = params.from || '';
    var to = params.to || '';

    var envCheck = Validation.validateEnv(env);
    if (!envCheck.valid) return jsonResponse({ success: false, error: envCheck.error }, 400);

    try {
      var rows = SheetHelper.getAllRows(SHEET);
      var result = rows
        .filter(function (r) {
          if (String(r.env) !== env) return false;
          if (from && String(r.date) < from) return false;
          if (to && String(r.date) > to) return false;
          return true;
        })
        .map(function (r) {
          return {
            date: String(r.date),
            email: parseInt(r.email, 10) || 0,
            whatsapp: parseInt(r.whatsapp, 10) || 0,
            address: parseInt(r.address, 10) || 0,
            instagram: parseInt(r.instagram, 10) || 0,
            linkedin: parseInt(r.linkedin, 10) || 0
          };
        })
        .sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });

      return jsonResponse({ success: true, data: result });
    } catch (err) {
      return jsonResponse({ success: false, error: err.message });
    }
  }

  return {
    recordClick: recordClick,
    getClicks: getClicks
  };
})();
