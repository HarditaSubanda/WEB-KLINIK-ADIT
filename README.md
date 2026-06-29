# Web Klinik — Hasil Refactor (Tahap 1: Modularisasi)

# Web Klinik — Hasil Refactor + Integrasi Machine Learning

## Setup cepat (WAJIB dibaca urutannya)

1. **Letakkan model hasil training** di `ml-service/model/`:
   - `random_forest_model.pkl`
   - `label_encoder.pkl`

   (Dua file ini dihasilkan oleh notebook Anda, BELUM termasuk dalam paket
   ini — lihat `ml-service/model/README.md`.)

2. **Jalankan ml-service (FastAPI)**:
   ```bash
   cd ml-service
   python -m venv venv && source venv/bin/activate
   pip install -r requirements.txt
   uvicorn main:app --reload --port 8000
   ```
   Cek `http://localhost:8000/health` → pastikan `model_loaded: true`.

3. **Buat tabel `predictions` di Supabase**: buka Supabase Dashboard → SQL
   Editor → jalankan isi file
   `supabase/migrations/0001_create_predictions_table.sql`.

4. **Jalankan Express**:
   ```bash
   npm install
   npm start
   ```
   Server berjalan di `http://localhost:3000`. `.env` sudah berisi
   `ML_API_KEY` yang SAMA dengan `ml-service/.env` — tidak perlu diubah
   untuk development lokal.

Login admin default (password lama "admin123" tetap berfungsi, sekarang
dalam bentuk hash — lihat `ADMIN_PASSWORD_HASH` di `.env`):

- Username: `admin`
- Password: `admin123`

**Ganti password ini sebelum dipakai untuk sidang/produksi**, caranya:

```bash
node -e "console.log(require('./utils/passwordUtil').hashPassword('password_baru_anda'))"
```

Salin hasilnya ke `ADMIN_PASSWORD_HASH` di file `.env`.

## Tahap 1 — Modularisasi (selesai)

- `app.js` yang tadinya berisi semua route & logic (141 baris) dipecah
  menjadi `config/`, `controllers/`, `services/`, `routes/`, `middleware/`,
  `utils/`.
- Dashboard admin (`/admin`) sekarang **wajib login** — sebelumnya bisa
  diakses langsung tanpa autentikasi.
- Password admin tidak lagi hardcode di kode maupun ditampilkan sebagai
  hint di halaman login.
- File `routes/password.txt` (kredensial dalam teks polos), `models/`
  (Mongoose, tidak terpakai), dan `informasi.ejs` duplikat di root sudah
  dihapus.
- `.env` tidak lagi ikut ter-zip ke version control (`.gitignore` baru
  ditambahkan) — **kredensial Supabase pada `.env` yang menyertai paket ini
  sebaiknya tetap dirotasi** karena sempat ada di ZIP sebelumnya.
- Semua fitur lama (booking, cek konflik jadwal, dashboard admin,
  update status, hapus data) perilakunya **tidak berubah**.

## Tahap 2 — Integrasi Machine Learning (selesai, kode)

- `ml-service/` — layanan FastAPI terpisah, memuat model sekali saat
  startup (`app/core/model_loader.py`), endpoint `POST /predict`.
- `config/symptoms.js` — daftar 10 gejala (checkbox), key-nya HARUS
  sama persis dengan kolom di `dataset.csv` Anda.
- `services/mlService.js` — HTTP client Express → FastAPI (pakai
  `fetch` bawaan Node, BUKAN `child_process`).
- `services/PredictionService.js` — validasi minimal 2 gejala → panggil
  ml-service → gabungkan info penyakit → simpan riwayat.
- `views/prediksi.ejs` — form publik + hasil prediksi (animasi loading,
  top-3 probabilitas, disclaimer).
- `views/admin/riwayat-prediksi.ejs` — search, filter per penyakit,
  pagination, hapus data.

**Catatan penting hasil analisis notebook** (lihat percakapan dengan
Claude untuk detail lengkap):
- Kolom `id_pasien` ikut tersimpan sebagai fitur model karena tidak
  sengaja tidak difilter di notebook (`select_dtypes(include=[np.number])`
  ikut menangkap kolom ID). Feature importance-nya **0.0000** (terverifikasi
  dari output notebook), jadi tidak memengaruhi hasil prediksi — FastAPI
  otomatis mengisi nilai ini dengan 0 saat inferensi.
- Kolom `jenis_kelamin` **tidak dipakai model** (otomatis terbuang karena
  bertipe teks, bukan numerik, saat notebook memisahkan fitur). Field ini
  tetap dikumpulkan & disimpan di formulir/riwayat untuk kelengkapan data
  rekam medis, tapi tidak memengaruhi hasil prediksi.
- Menu **"Data Pengguna"** dari spesifikasi awal tidak dibuat — aplikasi
  ini tidak punya sistem akun/registrasi pasien (booking & prediksi
  bersifat anonim, hanya admin yang login). Beri tahu Claude kalau Anda
  tetap menginginkan fitur ini, akan dirancang sebagai fitur terpisah.

## Deployment

- Express + EJS → Vercel (lihat `vercel.json`).
- FastAPI → Railway/Render/Fly.io (JANGAN Vercel — lihat
  `ml-service/README.md` untuk alasannya).

