// services/mlService.js
// Satu-satunya file yang berkomunikasi langsung dengan layanan FastAPI.
// Memakai fetch bawaan Node.js (tersedia sejak Node 18+) lewat HTTP biasa
// — BUKAN child_process — sesuai instruksi arsitektur:
//   Frontend → Express → FastAPI → Random Forest → Express → Frontend

const env = require('../config/env');

class MlServiceError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.name = 'MlServiceError';
        this.statusCode = statusCode;
    }
}

/**
 * Memanggil endpoint POST /predict pada layanan FastAPI.
 * @param {{ gejala: string[], umur?: number }} payload
 * @returns {Promise<object>} response JSON dari FastAPI (lihat PredictResponse)
 */
async function predict({ gejala, umur }) {
    const url = `${env.mlServiceUrl.replace(/\/$/, '')}/predict`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), env.mlRequestTimeoutMs);

    let response;
    try {
        response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Internal-Api-Key': env.mlApiKey,
            },
            body: JSON.stringify({ gejala, umur }),
            signal: controller.signal,
        });
    } catch (error) {
        if (error.name === 'AbortError') {
            throw new MlServiceError('Layanan prediksi tidak merespons (timeout). Silakan coba kembali.', 504);
        }
        throw new MlServiceError('Tidak dapat terhubung ke layanan prediksi. Silakan coba kembali.', 502);
    } finally {
        clearTimeout(timeout);
    }

    let body;
    try {
        body = await response.json();
    } catch (_error) {
        throw new MlServiceError('Respons layanan prediksi tidak valid.', 502);
    }

    if (!response.ok) {
        // FastAPI mengembalikan { detail: "..." } untuk error (format default FastAPI/Pydantic)
        const detail = typeof body.detail === 'string' ? body.detail : JSON.stringify(body.detail);
        throw new MlServiceError(detail || 'Terjadi kesalahan pada layanan prediksi.', response.status);
    }

    return body;
}

module.exports = { predict, MlServiceError };
