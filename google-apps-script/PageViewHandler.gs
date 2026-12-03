/**
 * PageViewHandler.gs — Handler untuk tabel page_views
 *
 * Skema sheet page_views:
 * id | date | env | count | updated_at
 */

var PageViewHandler = (function () {

  var SHEET = 'page_views';

  /**
   * POST action=recordView
   * body: { env: 'production' | 'development' }
   *
   * Pola upsert harian: satu baris per kombinasi date+env.
   * Jika sudah ada → count+1. Jika belum → INSERT baru.
   * Menggunakan LockService untuk mencegah race condition.
   */
  function recordView(body) {
    var env = body.env || 'production';
    var envCheck = Validation.validateEnv(env);
    if (!envCheck.valid) return jsonResponse({ success: false, error: envCheck.error }, 400);

    var lock = LockService.getScriptLock();
    try {
      lock.waitLock(10000); // Tunggu maksimal 10 detik
    } catch (e) {
      return jsonResponse({ success: false, error: 'Could not obtain lock. Try again.' }, 503);
    }

    try {
      var date = SheetHelper.today();
      var existing = SheetHelper.findRowByTwoColumns(SHEET, 'date', date, 'env', env);

      if (existing) {
        // Update: count + 1
        SheetHelper.updateRow(SHEET, existing.rowIndex, {
          count: (parseInt(existing.data.count, 10) || 0) + 1,
          updated_at: SheetHelper.nowISO()
        });
      } else {
        // Insert baru — gunakan insertRow agar urutan kolom sesuai header
        var newId = SheetHelper.generateNextId(SHEET);
        SheetHelper.insertRow(SHEET, {
          id: newId,
          date: date,
          env: env,
          count: 1,
          updated_at: SheetHelper.nowISO()
        });
      }

      return jsonResponse({ success: true });
    } catch (err) {
      return jsonResponse({ success: false, error: err.message });
    } finally {
      lock.releaseLock();
    }
  }

  /**
   * GET action=getViews&env=production&from=YYYY-MM-DD&to=YYYY-MM-DD
   * Mengembalikan array { date, count } difilter berdasarkan env dan rentang tanggal.
   */
  function getViews(params) {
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
          return { date: String(r.date), count: parseInt(r.count, 10) || 0 };
        })
        .sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });

      return jsonResponse({ success: true, data: result });
    } catch (err) {
      return jsonResponse({ success: false, error: err.message });
    }
  }

  /**
   * GET action=getLast7DaysViews&env=production
   * Mengembalikan array view 7 hari terakhir, terisi 0 jika tidak ada data.
   */
  function getLast7DaysViews(params) {
    var env = params.env || 'production';
    var envCheck = Validation.validateEnv(env);
    if (!envCheck.valid) return jsonResponse({ success: false, error: envCheck.error }, 400);

    try {
      // Hitung range 7 hari
      var now = new Date();
      var dates = [];
      for (var i = 6; i >= 0; i--) {
        var d = new Date(now.getTime() - i * 86400000);
        dates.push(SheetHelper.toDateString(d));
      }
      var from = dates[0];
      var to = dates[dates.length - 1];

      var rows = SheetHelper.getAllRows(SHEET);
      var map = {};
      rows.forEach(function (r) {
        if (String(r.env) === env && String(r.date) >= from && String(r.date) <= to) {
          map[String(r.date)] = parseInt(r.count, 10) || 0;
        }
      });

      var result = dates.map(function (date) {
        return { date: date, count: map[date] || 0 };
      });

      return jsonResponse({ success: true, data: result });
    } catch (err) {
      return jsonResponse({ success: false, error: err.message });
    }
  }

  return {
    recordView: recordView,
    getViews: getViews,
    getLast7DaysViews: getLast7DaysViews
  };
})();
