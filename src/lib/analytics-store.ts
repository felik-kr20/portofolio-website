/**
 * analytics-store.ts
 *
 * Semua operasi database portfolio.
 * Backend: Google Sheets + Google Apps Script (menggantikan Supabase).
 *
 * Semua pemanggilan dilakukan server-side (dari Next.js API routes),
 * sehingga APPS_SCRIPT_URL tidak perlu di-expose ke browser.
 */

// ─── Tipe Data ────────────────────────────────────────────────────────────────

export interface ViewEntry {
  date: string;
  count: number;
}

export interface ClickEntry {
  date: string;
  email: number;
  whatsapp: number;
  address: number;
  instagram: number;
  linkedin: number;
}

export interface CVRequestEntry {
  id: number;
  nama: string;
  company: string;
  email: string;
  whatsapp: string | null;
  env: string;
  created_at: string;
}

// ─── Konfigurasi ──────────────────────────────────────────────────────────────

function getAppsScriptUrl(): string {
  const url = process.env.APPS_SCRIPT_URL;
  if (!url) {
    console.error(
      '[analytics-store] Missing APPS_SCRIPT_URL environment variable. ' +
      'Set this in Vercel Dashboard → Settings → Environment Variables.'
    );
    return '';
  }
  return url;
}

// ─── HTTP Helpers ─────────────────────────────────────────────────────────────

/**
 * HTTP GET ke Apps Script.
 * Catatan: Apps Script Web App tidak butuh Content-Type header di GET —
 * justru mengirim header tersebut bisa menyebabkan preflight CORS gagal.
 */
async function gasGet<T>(params: Record<string, string>): Promise<T> {
  const baseUrl = getAppsScriptUrl();
  if (!baseUrl) throw new Error('APPS_SCRIPT_URL is not configured.');

  const qs = new URLSearchParams(params).toString();
  const url = `${baseUrl}?${qs}`;

  const res = await fetch(url, {
    method: 'GET',
    redirect: 'follow',
    // Tidak ada Content-Type header untuk GET — hindari preflight
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Apps Script GET failed: ${res.status} ${res.statusText} — ${text.slice(0, 200)}`);
  }

  const json = await res.json() as { success: boolean; data?: T; error?: string };
  if (!json.success) {
    throw new Error(`Apps Script error: ${json.error ?? 'Unknown error'}`);
  }
  return json.data as T;
}

/**
 * HTTP POST ke Apps Script dengan JSON body.
 */
async function gasPost(body: Record<string, unknown>): Promise<void> {
  const baseUrl = getAppsScriptUrl();
  if (!baseUrl) throw new Error('APPS_SCRIPT_URL is not configured.');

  const res = await fetch(baseUrl, {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Apps Script POST failed: ${res.status} ${res.statusText} — ${text.slice(0, 200)}`);
  }

  const json = await res.json() as { success: boolean; error?: string };
  if (!json.success) {
    throw new Error(`Apps Script error: ${json.error ?? 'Unknown error'}`);
  }
}

// ─── Page Views ───────────────────────────────────────────────────────────────

export async function recordView(env: 'development' | 'production' = 'production'): Promise<void> {
  await gasPost({ action: 'recordView', env });
}

export async function getViews(from: string, to: string, env: 'development' | 'production' = 'production'): Promise<ViewEntry[]> {
  return gasGet<ViewEntry[]>({ action: 'getViews', env, from, to });
}

export async function getLast7DaysViews(env: 'development' | 'production' = 'production'): Promise<ViewEntry[]> {
  return gasGet<ViewEntry[]>({ action: 'getLast7DaysViews', env });
}

// ─── Contact Clicks ───────────────────────────────────────────────────────────

export async function recordClick(
  type: 'email' | 'whatsapp' | 'address' | 'instagram' | 'linkedin',
  env: 'development' | 'production' = 'production'
): Promise<void> {
  await gasPost({ action: 'recordClick', type, env });
}

export async function getClicks(from: string, to: string, env: 'development' | 'production' = 'production'): Promise<ClickEntry[]> {
  return gasGet<ClickEntry[]>({ action: 'getClicks', env, from, to });
}

// ─── Site Settings ────────────────────────────────────────────────────────────

const SETTING_DEFAULTS: Record<string, string> = {
  open_to_opportunities: 'true',
};

export async function getSetting(key: string): Promise<string> {
  try {
    const data = await gasGet<{ key: string; value: string }>({ action: 'getSetting', key });
    return data.value;
  } catch (err) {
    console.warn(`getSetting('${key}') failed, returning default:`, err);
    return SETTING_DEFAULTS[key] ?? 'false';
  }
}

export async function setSetting(key: string, value: string): Promise<void> {
  await gasPost({ action: 'setSetting', key, value });
}

// ─── CV Requests ──────────────────────────────────────────────────────────────

export async function recordCVRequest(
  nama: string,
  company: string,
  email: string,
  whatsapp: string,
  env: 'development' | 'production' = 'production'
): Promise<void> {
  await gasPost({ action: 'recordCVRequest', nama, company, email, whatsapp: whatsapp || '', env });
}

export async function getCVRequests(
  env: 'development' | 'production' = 'production',
  filters?: { search?: string; from?: string; to?: string; page?: number; pageSize?: number }
): Promise<CVRequestEntry[]> {
  const params: Record<string, string> = { action: 'getCVRequests', env };
  if (filters?.search) params.search = filters.search;
  if (filters?.from) params.from = filters.from;
  if (filters?.to) params.to = filters.to;
  if (filters?.page) params.page = String(filters.page);
  if (filters?.pageSize) params.pageSize = String(filters.pageSize);

  const baseUrl = getAppsScriptUrl();
  if (!baseUrl) throw new Error('APPS_SCRIPT_URL is not configured.');

  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`${baseUrl}?${qs}`, {
    method: 'GET',
    redirect: 'follow',
  });

  if (!res.ok) throw new Error(`getCVRequests failed: ${res.status}`);

  const json = await res.json() as {
    success: boolean;
    data?: CVRequestEntry[];
    total?: number;
    page?: number;
    pageSize?: number;
    error?: string;
  };

  if (!json.success) throw new Error(json.error ?? 'getCVRequests error');
  return json.data ?? [];
}
