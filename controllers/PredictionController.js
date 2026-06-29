// controllers/PredictionController.js
const { SYMPTOMS, MIN_SYMPTOMS } = require('../config/symptoms');
const { DISEASE_INFO } = require('../utils/diseaseInfo');
const PredictionService = require('../services/PredictionService');
const PredictionHistoryService = require('../services/PredictionHistoryService');
const { MlServiceError } = require('../services/mlService');

function showPredictionForm(req, res) {
    res.render('prediksi', {
        symptoms: SYMPTOMS,
        minSymptoms: MIN_SYMPTOMS,
        error: null,
        result: null,
        old: {},
    });
}

async function runPrediction(req, res) {
    const { namaPasien, umur, jenisKelamin, gejala } = req.body;

    try {
        const result = await PredictionService.runPrediction({ namaPasien, umur, jenisKelamin, gejala });
        return res.render('prediksi', {
            symptoms: SYMPTOMS,
            minSymptoms: MIN_SYMPTOMS,
            error: null,
            result,
            old: {},
        });
    } catch (error) {
        const isValidationError = error.constructor.name === 'ValidationError';
        const isMlError = error instanceof MlServiceError;

        if (!isValidationError) {
            console.error('[PredictionController.runPrediction]', error);
        }

        return res.render('prediksi', {
            symptoms: SYMPTOMS,
            minSymptoms: MIN_SYMPTOMS,
            error: isValidationError || isMlError ? error.message : 'Terjadi kesalahan pada sistem. Silakan coba kembali.',
            result: null,
            old: req.body,
        });
    }
}

async function showHistory(req, res) {
    const { search = '', penyakit = '', page = '1' } = req.query;

    let historyResult = { data: [], total: 0, page: 1, totalPages: 1 };
    try {
        historyResult = await PredictionHistoryService.listPredictions({ search, penyakit, page: Number(page) });
    } catch (error) {
        console.error('[PredictionController.showHistory]', error);
    }

    res.render('admin/riwayat-prediksi', {
        riwayat: historyResult.data,
        total: historyResult.total,
        page: historyResult.page,
        totalPages: historyResult.totalPages,
        search,
        penyakit,
        daftarPenyakit: Object.keys(DISEASE_INFO),
    });
}

async function deleteHistory(req, res) {
    try {
        await PredictionHistoryService.deletePrediction(req.params.id);
    } catch (error) {
        console.error('[PredictionController.deleteHistory]', error);
    }
    res.redirect('/admin/riwayat-prediksi');
}

module.exports = { showPredictionForm, runPrediction, showHistory, deleteHistory };
