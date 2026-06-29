// config/supabaseClient.js
// Inisialisasi Supabase client satu kali, lalu dipakai ulang oleh semua
// service. Sebelumnya dibuat langsung di app.js — dipindah ke sini agar
// service lain tidak perlu tahu detail cara koneksinya dibuat.

const { createClient } = require('@supabase/supabase-js');
const env = require('./env');

const supabase = createClient(env.supabaseUrl, env.supabaseKey);

module.exports = supabase;
