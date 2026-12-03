'use client';
import { useEffect } from 'react';

// Key localStorage untuk menyimpan tanggal terakhir view tercatat
const VIEW_KEY = 'pv_last_view_date';

/**
 * Ambil tanggal hari ini format YYYY-MM-DD (lokal device)
 */
function getTodayString(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/**
 * Cek apakah device ini sudah tercatat view hari ini.
 * Gunakan localStorage agar persisten antar tab/reload.
 */
function hasViewedToday(): boolean {
  try {
    const last = localStorage.getItem(VIEW_KEY);
    return last === getTodayString();
  } catch {
    // localStorage tidak tersedia (SSR, private mode, dll) — anggap belum
    return false;
  }
}

/**
 * Tandai device ini sudah view hari ini.
 */
function markViewedToday(): void {
  try {
    localStorage.setItem(VIEW_KEY, getTodayString());
  } catch {
    // Abaikan jika localStorage tidak tersedia
  }
}

/**
 * Hook untuk merekam page view.
 * Hanya merekam sekali per device per hari berdasarkan localStorage.
 * Hari berganti (tanggal beda) → akan tercatat lagi.
 */
export function usePageView() {
  useEffect(() => {
    // Jangan track jika sudah view hari ini
    if (hasViewedToday()) return;

    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'view' }),
    })
      .then(res => {
        if (res.ok) {
          // Hanya tandai jika berhasil tercatat ke server
          markViewedToday();
        }
      })
      .catch(() => {
        // Jangan tandai jika gagal — akan coba lagi di reload berikutnya
      });
  }, []);
}

/**
 * Fungsi untuk merekam klik kontak.
 * Klik tidak di-deduplicate — setiap klik selalu tercatat.
 */
export function trackClick(target: 'email' | 'whatsapp' | 'address' | 'instagram' | 'linkedin') {
  fetch('/api/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'click', target }),
  }).catch(() => {});
}
