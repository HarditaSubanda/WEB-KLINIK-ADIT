// config/symptoms.js
// Daftar gejala yang ditampilkan sebagai checkbox di halaman Prediksi.
// PENTING: nilai `key` di sini HARUS PERSIS SAMA dengan nama kolom yang
// dipakai saat training model (lihat notebook bagian "2. Load Dataset",
// dataset.csv) — kalau key berbeda, FastAPI tidak akan mengenali gejala
// tersebut sebagai fitur model (akan masuk ke gejala_tidak_dikenali).

const SYMPTOMS = [
    { key: 'demam', label: 'Demam' },
    { key: 'batuk', label: 'Batuk' },
    { key: 'mual', label: 'Mual' },
    { key: 'muntah', label: 'Muntah' },
    { key: 'diare', label: 'Diare' },
    { key: 'sakit_kepala', label: 'Sakit Kepala' },
    { key: 'nyeri_otot', label: 'Nyeri Otot' },
    { key: 'menggigil', label: 'Menggigil' },
    { key: 'sesak_napas', label: 'Sesak Napas' },
    { key: 'ruam_merah', label: 'Ruam Merah' },
];

const MIN_SYMPTOMS = 2;

const VALID_KEYS = new Set(SYMPTOMS.map((s) => s.key));

module.exports = { SYMPTOMS, MIN_SYMPTOMS, VALID_KEYS };
