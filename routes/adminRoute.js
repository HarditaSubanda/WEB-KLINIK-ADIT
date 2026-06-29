// routes/adminRoute.js
// SEBELUMNYA: route ini tidak punya middleware proteksi apapun.
// Sekarang seluruh route di file ini WAJIB login admin (lihat
// requireAdminAuth di middleware/authMiddleware.js).
//
// PENTING: semua route admin (booking maupun riwayat prediksi) sengaja
// dikumpulkan dalam SATU router ini supaya `router.use(requireAdminAuth)`
// di bawah tidak bocor ke router lain. Express menjalankan middleware
// `.use()` untuk SEMUA path yang melewati router tempat ia didaftarkan —
// kalau route riwayat prediksi dipisah ke router lain yang di-mount
// SETELAH adminRoute tanpa prefix path eksplisit, route publik apapun
// yang di-mount setelah adminRoute berisiko ikut ter-intercept
// requireAdminAuth secara tidak sengaja.
const express = require('express');
const router = express.Router();
const AppointmentController = require('../controllers/AppointmentController');
const PredictionController = require('../controllers/PredictionController');
const { requireAdminAuth } = require('../middleware/authMiddleware');

router.use(requireAdminAuth);

// --- Booking (fitur lama) ---
router.get('/admin', AppointmentController.listForAdmin);
router.put('/admin/:id', AppointmentController.updateStatus);
router.delete('/admin/:id', AppointmentController.remove);

// --- Riwayat Prediksi (fitur baru) ---
router.get('/admin/riwayat-prediksi', PredictionController.showHistory);
router.delete('/admin/riwayat-prediksi/:id', PredictionController.deleteHistory);

module.exports = router;
