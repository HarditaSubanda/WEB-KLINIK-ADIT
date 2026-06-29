// config/env.js
// Satu sumber kebenaran untuk semua environment variable.
// Kalau ada variabel wajib yang belum diisi, server akan langsung gagal
// start dengan pesan yang jelas — lebih baik daripada error samar
// di tengah request nanti.

require('dotenv').config();

const REQUIRED_VARS = [
    'SUPABASE_URL',
    'SUPABASE_KEY',
    'SESSION_SECRET',
    'ADMIN_USERNAME',
    'ADMIN_PASSWORD_HASH',
    'ML_SERVICE_URL',
    'ML_API_KEY',
];

function ensureRequiredVarsExist() {
    const missing = REQUIRED_VARS.filter((key) => !process.env[key]);
    if (missing.length > 0) {
        throw new Error(
            `Environment variable wajib belum diisi: ${missing.join(', ')}. ` +
            'Cek file .env Anda (lihat .env.example sebagai contoh).'
        );
    }
}

ensureRequiredVarsExist();

module.exports = {
    port: process.env.PORT || 3000,
    nodeEnv: process.env.NODE_ENV || 'development',
    isProduction: process.env.NODE_ENV === 'production',

    supabaseUrl: process.env.SUPABASE_URL,
    supabaseKey: process.env.SUPABASE_KEY,

    sessionSecret: process.env.SESSION_SECRET,

    adminUsername: process.env.ADMIN_USERNAME,
    adminPasswordHash: process.env.ADMIN_PASSWORD_HASH,

    // Layanan FastAPI untuk prediksi penyakit.
    mlServiceUrl: process.env.ML_SERVICE_URL,
    mlApiKey: process.env.ML_API_KEY,
    // Berapa lama (ms) Express menunggu respons FastAPI sebelum menyerah.
    mlRequestTimeoutMs: Number(process.env.ML_REQUEST_TIMEOUT_MS) || 10000,
};
