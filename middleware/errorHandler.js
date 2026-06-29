// middleware/errorHandler.js
// Error handling terpusat. Sebelumnya setiap route hanya melakukan
// console.log(error) lalu lanjut seadanya — di sini errornya benar-benar
// ditangani dan pengguna tetap mendapat halaman yang masuk akal.

const env = require('../config/env');

function notFoundHandler(req, res) {
    res.status(404);
    res.send('Halaman tidak ditemukan.');
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
    console.error('[ERROR]', err);

    const message = env.isProduction
        ? 'Terjadi kesalahan pada sistem. Silakan coba kembali.'
        : err.message;

    res.status(err.statusCode || 500);
    res.send(message);
}

module.exports = { notFoundHandler, errorHandler };
