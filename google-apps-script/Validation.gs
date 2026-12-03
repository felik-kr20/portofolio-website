/**
 * Validation.gs — Validasi input sebelum disimpan ke database
 */

var Validation = (function () {

  /**
   * Pastikan env adalah 'development' atau 'production'
   */
  function validateEnv(env) {
    if (env !== 'development' && env !== 'production') {
      return { valid: false, error: 'Invalid env. Must be "development" or "production".' };
    }
    return { valid: true };
  }

  /**
   * Pastikan tanggal format YYYY-MM-DD
   */
  function validateDate(dateStr) {
    if (!dateStr) return { valid: false, error: 'Date is required.' };
    var pattern = /^\d{4}-\d{2}-\d{2}$/;
    if (!pattern.test(dateStr)) {
      return { valid: false, error: 'Date must be in YYYY-MM-DD format.' };
    }
    var d = new Date(dateStr);
    if (isNaN(d.getTime())) {
      return { valid: false, error: 'Invalid date value.' };
    }
    return { valid: true };
  }

  /**
   * Pastikan click type valid
   */
  function validateClickType(type) {
    var valid = ['email', 'whatsapp', 'address', 'instagram', 'linkedin'];
    if (!type || valid.indexOf(type) === -1) {
      return { valid: false, error: 'Invalid click type. Must be one of: ' + valid.join(', ') };
    }
    return { valid: true };
  }

  /**
   * Validasi data CV request
   */
  function validateCVRequest(body) {
    if (!body.nama || String(body.nama).trim() === '') {
      return { valid: false, error: 'nama is required.' };
    }
    if (!body.company || String(body.company).trim() === '') {
      return { valid: false, error: 'company is required.' };
    }
    if (!body.email || String(body.email).trim() === '') {
      return { valid: false, error: 'email is required.' };
    }
    // Validasi format email sederhana
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(String(body.email).trim())) {
      return { valid: false, error: 'email format is invalid.' };
    }
    if (body.env) {
      var envCheck = validateEnv(body.env);
      if (!envCheck.valid) return envCheck;
    }
    return { valid: true };
  }

  /**
   * Validasi setting key dan value
   */
  function validateSetting(body) {
    if (!body.key || String(body.key).trim() === '') {
      return { valid: false, error: 'key is required.' };
    }
    if (body.value === undefined || body.value === null) {
      return { valid: false, error: 'value is required.' };
    }
    return { valid: true };
  }

  return {
    validateEnv: validateEnv,
    validateDate: validateDate,
    validateClickType: validateClickType,
    validateCVRequest: validateCVRequest,
    validateSetting: validateSetting
  };
})();
