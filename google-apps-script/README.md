# Google Apps Script — Portfolio Analytics Backend

Backend API untuk portfolio website menggunakan Google Apps Script + Google Sheets sebagai pengganti Supabase.

## Struktur File

| File | Tanggung Jawab |
|---|---|
| `Code.gs` | Entry point: `doGet()` dan `doPost()` |
| `Router.gs` | Routing berdasarkan `action` parameter |
| `Setup.gs` | Inisialisasi sheet & header |
| `SheetHelper.gs` | Utilitas baca/tulis Sheets |
| `Validation.gs` | Validasi input |
| `PageViewHandler.gs` | CRUD tabel `page_views` |
| `ContactClickHandler.gs` | CRUD tabel `contact_clicks` |
| `SettingsHandler.gs` | CRUD tabel `site_settings` |
| `CVRequestHandler.gs` | CRUD tabel `cv_requests` |

---

## Cara Deploy

### 1. Buka Apps Script dari Google Sheets

1. Buka Spreadsheet: https://docs.google.com/spreadsheets/d/1mPgK0gYGo_IXXo2kFlKaaw5SE9AIRJnEPzIXXC2rLoc
2. Klik menu **Extensions → Apps Script**
3. Project Apps Script akan terbuka di tab baru

### 2. Salin semua file .gs

Untuk setiap file `.gs` di folder ini:
1. Di Apps Script editor, klik **+** di sidebar Files → pilih **Script**
2. Beri nama file yang sama (tanpa `.gs`)
3. Salin isi file ke editor
4. Simpan dengan **Ctrl+S**

Urutan file yang perlu dibuat (urutan penting karena ada dependency):
1. `Code` (ganti isi `Code.gs` default)
2. `SheetHelper`
3. `Validation`
4. `Setup`
5. `Router`
6. `PageViewHandler`
7. `ContactClickHandler`
8. `SettingsHandler`
9. `CVRequestHandler`

### 3. Inisialisasi Sheet

1. Di Apps Script editor, pilih fungsi `Setup.initializeSheets` dari dropdown
2. Klik **Run** → Izinkan permissions yang diminta
3. Cek Spreadsheet — 4 sheet harus sudah terbuat: `page_views`, `contact_clicks`, `site_settings`, `cv_requests`

### 4. Deploy sebagai Web App

1. Klik **Deploy → New deployment**
2. Pilih type: **Web app**
3. Isi description: `Portfolio API v1`
4. **Execute as**: `Me` (akun Google Anda)
5. **Who has access**: `Anyone` ← PENTING agar bisa diakses dari Vercel
6. Klik **Deploy**
7. **Salin URL** yang muncul — format: `https://script.google.com/macros/s/XXXX/exec`

### 5. Update Environment Variable di Vercel

Di Vercel Dashboard → Project → Settings → Environment Variables:
- Tambah: `APPS_SCRIPT_URL` = `https://script.google.com/macros/s/XXXX/exec`
- Hapus: `NEXT_PUBLIC_SUPABASE_URL`
- Hapus: `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

---

## API Reference

### GET Endpoints

```
GET ?action=getViews&env=production&from=2025-01-01&to=2025-01-31
GET ?action=getLast7DaysViews&env=production
GET ?action=getClicks&env=production&from=2025-01-01&to=2025-01-31
GET ?action=getSetting&key=open_to_opportunities
GET ?action=getCVRequests&env=production&search=&from=&to=&page=1&pageSize=10
GET ?action=initSheets
```

### POST Endpoints

```json
POST body: { "action": "recordView", "env": "production" }
POST body: { "action": "recordClick", "type": "email", "env": "production" }
POST body: { "action": "setSetting", "key": "open_to_opportunities", "value": "true" }
POST body: { "action": "recordCVRequest", "nama": "Budi", "company": "PT ABC", "email": "budi@abc.com", "whatsapp": "08123456789", "env": "production" }
```

### Response Format

Semua response menggunakan format konsisten:
```json
{ "success": true, "data": ... }
{ "success": false, "error": "pesan error" }
```

---

## Catatan Penting

- **LockService** digunakan di semua operasi write untuk mencegah race condition
- **Setiap deploy baru** (re-deploy) akan menghasilkan URL baru — perbarui env var di Vercel jika re-deploy
- Untuk **update kode** tanpa mengubah URL: gunakan **Deploy → Manage deployments → Edit** lalu pilih versi baru
