// controllers/AppointmentController.js
// Logic yang sebelumnya ditulis langsung di app.js (route /booking dan
// route admin untuk appointment) dipindah ke sini. Perilakunya disengaja
// dibuat SAMA seperti sebelumnya — hanya strukturnya yang dirapikan.

const AppointmentService = require('../services/AppointmentService');

function showBookingForm(req, res) {
    res.render('booking', { error: null, old: {} });
}

async function createBooking(req, res) {
    const { dokter, tanggal, jam } = req.body;

    let adaKonflik;
    try {
        adaKonflik = await AppointmentService.findConfirmedConflict({ dokter, tanggal, jam });
    } catch (error) {
        console.error('[AppointmentController.createBooking] cek konflik gagal', error);
        return res.render('booking', {
            error: 'Terjadi kesalahan saat memeriksa jadwal. Coba lagi.',
            old: req.body,
        });
    }

    if (adaKonflik) {
        return res.render('booking', {
            error: `Jadwal pada tanggal ${tanggal} jam ${jam} untuk ${dokter} sudah penuh (telah dikonfirmasi). Silakan pilih tanggal atau jam yang lain.`,
            old: req.body,
        });
    }

    try {
        await AppointmentService.createAppointment(req.body);
    } catch (error) {
        console.error('[AppointmentController.createBooking]', error);
        return res.render('booking', {
            error: 'Gagal menyimpan data. Cek koneksi internet.',
            old: req.body,
        });
    }

    res.redirect('/?pesan=sukses');
}

async function listForAdmin(req, res) {
    let janji = [];
    try {
        janji = await AppointmentService.getAllAppointments();
    } catch (error) {
        console.error('[AppointmentController.listForAdmin]', error);
        janji = [];
    }
    res.render('admin', { janji, adminUsername: req.session.adminUsername || 'Admin' });
}

async function updateStatus(req, res, next) {
    try {
        await AppointmentService.updateAppointmentStatus(req.params.id, req.body.status);
    } catch (error) {
        console.error('[AppointmentController.updateStatus]', error);
    }
    res.redirect('/admin');
}

async function remove(req, res, next) {
    try {
        await AppointmentService.deleteAppointment(req.params.id);
    } catch (error) {
        console.error('[AppointmentController.remove]', error);
    }
    res.redirect('/admin');
}

module.exports = {
    showBookingForm,
    createBooking,
    listForAdmin,
    updateStatus,
    remove,
};
