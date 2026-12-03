/**
 * env-helpers.ts (tetap bernama supabase.ts agar tidak perlu update import di tempat lain)
 *
 * Berisi helper untuk deteksi environment dari HTTP request.
 * Supabase telah dihapus — database sekarang menggunakan Google Sheets + Apps Script.
 */

// Deteksi environment dari host header request
// Lokal = localhost, live = domain asli
export function getEnvFromHost(host: string | null): 'development' | 'production' {
  if (!host) return 'production';
  const h = host.split(':')[0]; // hapus port
  if (h === 'localhost' || h === '127.0.0.1' || h.startsWith('192.168.')) {
    return 'development';
  }
  return 'production';
}

// Fallback untuk kode yang masih pakai getEnv() tanpa req
export function getEnv(): 'development' | 'production' {
  if (process.env.APP_ENV === 'production') return 'production';
  if (process.env.APP_ENV === 'development') return 'development';
  if (process.env.NODE_ENV !== 'production') return 'development';
  return 'production';
}
