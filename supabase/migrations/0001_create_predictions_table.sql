-- supabase/migrations/0001_create_predictions_table.sql
-- Jalankan file ini di Supabase Dashboard → SQL Editor → New query.
-- Tabel ini menyimpan riwayat prediksi penyakit (lihat
-- services/PredictionHistoryService.js di sisi Express).

create table if not exists public.predictions (
    id                bigint generated always as identity primary key,
    nama_pasien       text not null,
    umur              int not null,
    jenis_kelamin     text not null,
    gejala            jsonb not null default '[]'::jsonb,
    hasil_utama       text not null,
    top3              jsonb not null default '[]'::jsonb,
    tanggal_prediksi  timestamptz not null default now()
);

-- Aktifkan ekstensi pg_trgm dulu (dibutuhkan oleh index pencarian nama
-- di bawah). Aman dijalankan berkali-kali.
create extension if not exists pg_trgm;

-- Index untuk mempercepat pencarian nama pasien & filter penyakit di
-- dashboard admin (search/filter/pagination).
create index if not exists idx_predictions_nama_pasien
    on public.predictions using gin (nama_pasien gin_trgm_ops);
create index if not exists idx_predictions_hasil_utama
    on public.predictions (hasil_utama);
create index if not exists idx_predictions_tanggal
    on public.predictions (tanggal_prediksi desc);

-- CATATAN KEAMANAN:
-- Tabel `appointments` yang sudah ada di project Anda diakses langsung
-- memakai SUPABASE_KEY (anon/publishable key) tanpa Row Level Security
-- aktif — kalau tidak, insert/select dari Express akan otomatis ditolak
-- Supabase begitu RLS diaktifkan tanpa policy. Supaya `predictions`
-- berperilaku konsisten dan TIDAK gagal tersimpan, RLS sengaja TIDAK
-- diaktifkan di sini.
--
-- Kalau nanti Anda ingin mengetatkan akses (mis. memakai service_role
-- key khusus di server, atau menambah autentikasi Supabase Auth),
-- aktifkan RLS lalu buat policy eksplisit, contoh:
--
--   alter table public.predictions enable row level security;
--   create policy "allow service access" on public.predictions
--     for all using (true) with check (true);
--
-- (sesuaikan kondisi policy dengan kebutuhan keamanan Anda)
