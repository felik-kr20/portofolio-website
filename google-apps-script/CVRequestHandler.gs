/**
 * CVRequestHandler.gs — Handler untuk tabel cv_requests
 *
 * Skema sheet cv_requests:
 * id | nama | company | email | whatsapp | env | created_at
 */

var CVRequestHandler = (function () {

  var SHEET = 'cv_requests';

  /**
   * POST action=recordCVRequest
   * body: { nama, company, email, whatsapp?, env? }
   * Append-only: hanya INSERT, tidak ada update/delete.
   */
  function recordCVRequest(body) {
    var check = Validation.validateCVRequest(body);
    if (!check.valid) return jsonResponse({ success: false, error: check.error }, 400);

    var env = (body.env === 'development') ? 'development' : 'production';
    var nama = String(body.nama).trim();
    var company = String(body.company).trim();
    var email = String(body.email).trim().toLowerCase();
    var whatsapp = body.whatsapp ? String(body.whatsapp).trim() : '';

    var lock = LockService.getScriptLock();
    try {
      lock.waitLock(10000);
    } catch (e) {
      return jsonResponse({ success: false, error: 'Could not obtain lock. Try again.' }, 503);
    }

    try {
      var newId = SheetHelper.generateNextId(SHEET);
      SheetHelper.insertRow(SHEET, {
        id: newId,
        nama: nama,
        company: company,
        email: email,
        whatsapp: whatsapp,
        env: env,
        created_at: SheetHelper.nowISO()
      });

      return jsonResponse({ success: true, id: newId });
    } catch (err) {
      return jsonResponse({ success: false, error: err.message });
    } finally {
      lock.releaseLock();
    }
  }

  /**
   * GET action=getCVRequests&env=production&search=&from=YYYY-MM-DD&to=YYYY-MM-DD&page=1&pageSize=10
   * Mengembalikan data dengan pagination dan filter.
   */
  function getCVRequests(params) {
    var env = (params.env === 'development') ? 'development' : 'production';
    var search = (params.search || '').toLowerCase().trim();
    var from = params.from || '';
    var to = params.to || '';
    var page = Math.max(1, parseInt(params.page, 10) || 1);
    var pageSize = Math.min(100, Math.max(1, parseInt(params.pageSize, 10) || 10));

    try {
      var rows = SheetHelper.getAllRows(SHEET);

      // Filter berdasarkan env
      var filtered = rows.filter(function (r) {
        return String(r.env) === env;
      });

      // Filter berdasarkan tanggal (created_at)
      if (from) {
        var fromDate = from + 'T00:00:00.000Z';
        filtered = filtered.filter(function (r) {
          return String(r.created_at) >= fromDate;
        });
      }
      if (to) {
        var toDate = to + 'T23:59:59.999Z';
        filtered = filtered.filter(function (r) {
          return String(r.created_at) <= toDate;
        });
      }

      // Sort descending by created_at (terbaru dulu)
      filtered.sort(function (a, b) {
        var da = String(a.created_at);
        var db = String(b.created_at);
        return da < db ? 1 : da > db ? -1 : 0;
      });

      // Client-side search pada nama, company, email, whatsapp
      if (search) {
        filtered = filtered.filter(function (r) {
          return (
            String(r.nama || '').toLowerCase().indexOf(search) !== -1 ||
            String(r.company || '').toLowerCase().indexOf(search) !== -1 ||
            String(r.email || '').toLowerCase().indexOf(search) !== -1 ||
            String(r.whatsapp || '').toLowerCase().indexOf(search) !== -1
          );
        });
      }

      // Pagination
      var total = filtered.length;
      var start = (page - 1) * pageSize;
      var paged = filtered.slice(start, start + pageSize);

      // Normalisasi data untuk response
      var data = paged.map(function (r) {
        return {
          id: parseInt(r.id, 10) || 0,
          nama: String(r.nama || ''),
          company: String(r.company || ''),
          email: String(r.email || ''),
          whatsapp: r.whatsapp ? String(r.whatsapp) : null,
          env: String(r.env || ''),
          created_at: String(r.created_at || '')
        };
      });

      return jsonResponse({
        success: true,
        data: data,
        total: total,
        page: page,
        pageSize: pageSize
      });
    } catch (err) {
      return jsonResponse({ success: false, error: err.message });
    }
  }

  return {
    recordCVRequest: recordCVRequest,
    getCVRequests: getCVRequests
  };
})();
