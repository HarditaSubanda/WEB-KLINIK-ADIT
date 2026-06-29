// services/AppointmentService.js
// Semua query Supabase terkait janji temu dikumpulkan di sini.
// Controller tidak lagi bicara langsung ke Supabase — supaya kalau suatu
// saat database diganti, hanya file ini yang perlu disentuh.

const supabase = require('../config/supabaseClient');

const TABLE = 'appointments';

/**
 * Mengecek apakah sudah ada janji temu yang DIKONFIRMASI pada dokter,
 * tanggal, dan jam yang sama (logic asli dipindah apa adanya dari app.js).
 */
async function findConfirmedConflict({ dokter, tanggal, jam }) {
    const { data, error } = await supabase
        .from(TABLE)
        .select('id')
        .eq('dokter', dokter)
        .eq('tanggal', tanggal)
        .eq('jam', jam)
        .eq('status', 'Dikonfirmasi');

    if (error) throw error;
    return data && data.length > 0;
}

async function createAppointment(payload) {
    const { namaPasien, nik, noHp, poli, dokter, tanggal, jam, keluhan } = payload;

    const { error } = await supabase.from(TABLE).insert([
        {
            nama_pasien: namaPasien,
            nik: nik,
            no_hp: noHp,
            poli: poli,
            dokter: dokter,
            tanggal: tanggal,
            jam: jam,
            keluhan: keluhan,
            status: 'Menunggu',
        },
    ]);

    if (error) throw error;
}

async function getAllAppointments() {
    const { data, error } = await supabase
        .from(TABLE)
        .select('*')
        .order('tanggal', { ascending: false });

    if (error) throw error;
    return data || [];
}

async function updateAppointmentStatus(id, status) {
    const { error } = await supabase.from(TABLE).update({ status }).eq('id', id);
    if (error) throw error;
}

async function deleteAppointment(id) {
    const { error } = await supabase.from(TABLE).delete().eq('id', id);
    if (error) throw error;
}

module.exports = {
    findConfirmedConflict,
    createAppointment,
    getAllAppointments,
    updateAppointmentStatus,
    deleteAppointment,
};
