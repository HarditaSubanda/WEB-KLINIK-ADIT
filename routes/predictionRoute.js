// routes/predictionRoute.js
// HANYA route publik. Route admin untuk riwayat prediksi sengaja
// digabung ke routes/adminRoute.js — lihat catatan di file tersebut
// soal mengapa requireAdminAuth tidak boleh tersebar di banyak router.
const express = require('express');
const router = express.Router();
const PredictionController = require('../controllers/PredictionController');

router.get('/prediksi', PredictionController.showPredictionForm);
router.post('/prediksi', PredictionController.runPrediction);

module.exports = router;
