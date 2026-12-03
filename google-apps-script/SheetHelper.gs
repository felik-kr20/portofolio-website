/**
 * SheetHelper.gs — Utilitas umum untuk operasi Google Sheets
 */

var SheetHelper = (function () {

  /**
   * Ambil sheet berdasarkan nama. Throw error jika tidak ditemukan.
   */
  function getSheet(name) {
    var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    var sheet = ss.getSheetByName(name);
    if (!sheet) throw new Error('Sheet "' + name + '" not found. Run initSheets first.');
    return sheet;
  }

  /**
   * Baca seluruh data sheet (kecuali header) sebagai array of objects.
   * Semua nilai dikonversi ke string untuk konsistensi (menghindari Date object dari Sheets).
   */
  function getAllRows(sheetName) {
    var sheet = getSheet(sheetName);
    var lastRow = sheet.getLastRow();
    if (lastRow <= 1) return [];

    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    var dataRange = sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn());
    var values = dataRange.getValues();

    return values
      .filter(function (row) {
        return row.some(function (cell) { return cell !== '' && cell !== null; });
      })
      .map(function (row) {
        var obj = {};
        headers.forEach(function (header, i) {
          var val = row[i];
          // Konversi Date object ke string ISO agar bisa dicompare
          if (val instanceof Date) {
            // Untuk kolom 'date' (YYYY-MM-DD), format khusus
            if (header === 'date') {
              val = Utilities.formatDate(val, 'UTC', 'yyyy-MM-dd');
            } else {
              val = val.toISOString();
            }
          }
          obj[header] = val;
        });
        return obj;
      });
  }

  /**
   * Cari baris berdasarkan dua kolom sekaligus (AND condition).
   * Mengembalikan { rowIndex, data } atau null.
   * rowIndex adalah 1-based (termasuk header row).
   */
  function findRowByTwoColumns(sheetName, col1, val1, col2, val2) {
    var rows = getAllRows(sheetName);
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      // Bandingkan sebagai string setelah normalisasi
      var match1 = String(r[col1]).trim() === String(val1).trim();
      var match2 = String(r[col2]).trim() === String(val2).trim();
      if (match1 && match2) {
        return { rowIndex: i + 2, data: r };
      }
    }
    return null;
  }

  /**
   * Cari baris berdasarkan satu kolom.
   */
  function findRowByColumn(sheetName, columnName, value) {
    var rows = getAllRows(sheetName);
    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i][columnName]).trim() === String(value).trim()) {
        return { rowIndex: i + 2, data: rows[i] };
      }
    }
    return null;
  }

  /**
   * Update kolom-kolom tertentu pada baris tertentu (rowIndex 1-based).
   */
  function updateRow(sheetName, rowIndex, updates) {
    var sheet = getSheet(sheetName);
    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    var rowValues = sheet.getRange(rowIndex, 1, 1, sheet.getLastColumn()).getValues()[0];

    Object.keys(updates).forEach(function (key) {
      var colIdx = headers.indexOf(key);
      if (colIdx !== -1) {
        rowValues[colIdx] = updates[key];
      }
    });

    sheet.getRange(rowIndex, 1, 1, sheet.getLastColumn()).setValues([rowValues]);
  }

  /**
   * Insert baris baru berdasarkan header — pastikan urutan nilai sesuai kolom.
   * @param {string} sheetName
   * @param {Object} rowData - object { kolom: nilai }
   */
  function insertRow(sheetName, rowData) {
    var sheet = getSheet(sheetName);
    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    var row = headers.map(function (header) {
      var val = rowData[header];
      return (val !== undefined && val !== null) ? val : '';
    });
    sheet.appendRow(row);
  }

  /**
   * Generate ID numerik berikutnya berdasarkan kolom 'id'.
   */
  function generateNextId(sheetName) {
    var sheet = getSheet(sheetName);
    var lastRow = sheet.getLastRow();
    if (lastRow <= 1) return 1;

    var ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
    var maxId = 0;
    ids.forEach(function (row) {
      var id = parseInt(row[0], 10);
      if (!isNaN(id) && id > maxId) maxId = id;
    });
    return maxId + 1;
  }

  /**
   * Format tanggal ke YYYY-MM-DD
   */
  function toDateString(date) {
    var d = date instanceof Date ? date : new Date(date);
    return Utilities.formatDate(d, 'Asia/Jakarta', 'yyyy-MM-dd');
  }

  /**
   * Tanggal hari ini sebagai YYYY-MM-DD (timezone Asia/Jakarta)
   */
  function today() {
    return Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd');
  }

  /**
   * Timestamp ISO 8601 sekarang
   */
  function nowISO() {
    return new Date().toISOString();
  }

  return {
    getSheet: getSheet,
    getAllRows: getAllRows,
    findRowByColumn: findRowByColumn,
    findRowByTwoColumns: findRowByTwoColumns,
    updateRow: updateRow,
    insertRow: insertRow,
    generateNextId: generateNextId,
    toDateString: toDateString,
    today: today,
    nowISO: nowISO
  };
})();
