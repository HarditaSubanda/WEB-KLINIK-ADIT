// app.js
// SEBELUMNYA: file ini berisi SEMUA route, koneksi database, dan business
// logic dalam satu file (141 baris, tidak terstruktur). Sekarang app.js
// hanya bertugas: setup middleware dasar lalu memasang route yang sudah
// dipecah ke modul masing-masing (controllers/services/routes).

const env = require('./config/env'); // wajib paling atas: validasi .env dulu

const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const methodOverride = require('method-override');

const pageRoute = require('./routes/pageRoute');
const appointmentRoute = require('./routes/appointmentRoute');
const authRoute = require('./routes/authRoute');
const adminRoute = require('./routes/adminRoute');
const predictionRoute = require('./routes/predictionRoute');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();

// --- VIEW ENGINE ---
app.set('view engine', 'ejs');

// --- MIDDLEWARE DASAR ---
app.use(express.static('public'));
// Express 5 sudah punya body parser bawaan — tidak perlu lagi
// package "body-parser" terpisah (sebelumnya dipakai padahal tidak
// terdaftar di package.json, hanya kebetulan ikut ter-install sebagai
// dependency bawaan Express).
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

// --- SESSION & FLASH MESSAGE (sebelumnya terpasang di package.json tapi
// tidak pernah benar-benar dipakai) ---
app.use(
    session({
        secret: env.sessionSecret,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: env.isProduction, // hanya kirim cookie lewat HTTPS saat production
            maxAge: 1000 * 60 * 60 * 2, // 2 jam
        },
    })
);
app.use(flash());

// Membuat status login admin otomatis tersedia di SEMUA view (termasuk
// partials/header.ejs) tanpa perlu di-pass manual di setiap res.render().
app.use((req, res, next) => {
    res.locals.isAdmin = Boolean(req.session && req.session.isAdmin);
    next();
});

// --- ROUTES ---
app.use(pageRoute);
app.use(appointmentRoute);
app.use(authRoute);
app.use(adminRoute);
app.use(predictionRoute);

// --- 404 & ERROR HANDLER (harus dipasang paling akhir) ---
app.use(notFoundHandler);
app.use(errorHandler);

// --- JALANKAN SERVER ---
app.listen(env.port, () => {
    console.log(`Server berjalan di http://localhost:${env.port}`);
});

module.exports = app;
