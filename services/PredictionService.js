// services/PredictionService.js
// Mengorkestrasi alur prediksi end-to-end:
//   1. Validasi minimal 2 gejala (TIDAK boleh sampai ke FastAPI kalau gagal)
//   2. Panggil mlService → FastAPI → Random Forest
//   3. Gabungkan hasil dengan info statis penyakit (deskripsi, saran awal)
//   4. Simpan riwayat ke Supabase
//   5. Kembalikan objek siap-pakai untuk view

const { SYMPTOMS, MIN_SYMPTOMS, VALID_KEYS } = require('../config/symptoms');
const { getDiseaseInfo } = require('../utils/diseaseInfo');
const mlService = require('./mlService');
const PredictionHistoryService = require('./PredictionHistoryService');

class ValidationError extends Error {}

const SYMPTOM_LABEL_BY_KEY = new Map(SYMPTOMS.map((s) => [s.key, s.label]));

/**
 * @param {{ namaPasien: string, umur: string|number, jenisKelamin: string, gejala: string[] }} input
 */
async function runPrediction({ namaPasien, umur, jenisKelamin, gejala }) {
    // --- 1. Validasi (sesuai instruksi: jangan kirim ke ML sebelum valid) ---
    const gejalaTerpilih = (Array.isArray(gejala) ? gejala : [gejala]).filter(Boolean);
    const gejalaValid = gejalaTerpilih.filter((g) => VALID_KEYS.has(g));

    if (gejalaValid.length < MIN_SYMPTOMS) {
        throw new ValidationError('Silakan pilih minimal dua gejala sebelum melakukan prediksi.');
    }

    if (!namaPasien || !namaPasien.trim()) {
        throw new ValidationError('Nama pasien wajib diisi.');
    }

    const umurNumber = Number(umur);
    if (!Number.isFinite(umurNumber) || umurNumber <= 0 || umurNumber > 120) {
        throw new ValidationError('Umur tidak valid.');
    }

    // --- 2. Panggil layanan ML ---
    const hasilMl = await mlService.predict({ gejala: gejalaValid, umur: umurNumber });

    // --- 3. Gabungkan dengan info statis penyakit ---
    const top3DenganInfo = hasilMl.top3.map((item) => ({
        ...item,
        info: getDiseaseInfo(item.penyakit),
    }));
    const infoPenyakitUtama = getDiseaseInfo(hasilMl.prediksi_utama);

    const gejalaLabel = gejalaValid.map((key) => SYMPTOM_LABEL_BY_KEY.get(key) || key);

    // --- 4. Simpan riwayat (kegagalan simpan TIDAK boleh menggagalkan
    //         tampilnya hasil prediksi ke pasien — hanya dicatat di log) ---
    try {
        await PredictionHistoryService.createPredictionRecord({
            namaPasien: namaPasien.trim(),
            umur: umurNumber,
            jenisKelamin,
            gejala: gejalaLabel,
            hasilUtama: hasilMl.prediksi_utama,
            top3: hasilMl.top3,
        });
    } catch (error) {
        console.error('[PredictionService.runPrediction] gagal menyimpan riwayat', error);
    }

    // --- 5. Bentuk hasil akhir untuk view ---
    return {
        namaPasien: namaPasien.trim(),
        umur: umurNumber,
        jenisKelamin,
        gejalaLabel,
        prediksiUtama: hasilMl.prediksi_utama,
        infoPenyakitUtama,
        top3: top3DenganInfo,
    };
}

module.exports = { runPrediction, ValidationError };
