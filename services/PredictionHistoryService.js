// services/PredictionHistoryService.js
// Query Supabase untuk tabel `predictions` (riwayat prediksi penyakit).
// Pola sama persis dengan AppointmentService.js — controller tidak bicara
// langsung ke Supabase.
//
// Skema tabel (lihat supabase/migrations/0001_create_predictions_table.sql):
//   id               bigint identity primary key
//   nama_pasien      text
//   umur             int
//   jenis_kelamin    text
//   gejala           jsonb   -- array label gejala terpilih, mis. ["Demam","Batuk"]
//   hasil_utama      text    -- nama penyakit dengan probabilitas tertinggi
//   top3             jsonb   -- array {penyakit, probabilitas, probabilitas_persen}
//   tanggal_prediksi timestamptz default now()

const supabase = require('../config/supabaseClient');

const TABLE = 'predictions';
const DEFAULT_PAGE_SIZE = 10;

async function createPredictionRecord({ namaPasien, umur, jenisKelamin, gejala, hasilUtama, top3 }) {
    const { data, error } = await supabase
        .from(TABLE)
        .insert([
            {
                nama_pasien: namaPasien,
                umur: umur,
                jenis_kelamin: jenisKelamin,
                gejala: gejala,
                hasil_utama: hasilUtama,
                top3: top3,
            },
        ])
        .select()
        .single();

    if (error) throw error;
    return data;
}

/**
 * Mengambil daftar riwayat prediksi dengan dukungan pencarian nama pasien,
 * filter berdasarkan penyakit, dan pagination.
 */
async function listPredictions({ search = '', penyakit = '', page = 1, pageSize = DEFAULT_PAGE_SIZE } = {}) {
    const currentPage = Math.max(1, Number(page) || 1);
    const from = (currentPage - 1) * pageSize;
    const to = from + pageSize - 1;

    let query = supabase
        .from(TABLE)
        .select('*', { count: 'exact' })
        .order('tanggal_prediksi', { ascending: false })
        .range(from, to);

    if (search) {
        query = query.ilike('nama_pasien', `%${search}%`);
    }
    if (penyakit) {
        query = query.eq('hasil_utama', penyakit);
    }

    const { data, error, count } = await query;
    if (error) throw error;

    const total = count || 0;
    return {
        data: data || [],
        total,
        page: currentPage,
        totalPages: Math.max(1, Math.ceil(total / pageSize)),
    };
}

async function deletePrediction(id) {
    const { error } = await supabase.from(TABLE).delete().eq('id', id);
    if (error) throw error;
}

module.exports = { createPredictionRecord, listPredictions, deletePrediction };
