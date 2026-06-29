// controllers/AuthController.js
// SEBELUMNYA: username & password admin di-hardcode ("admin" / "admin123")
// langsung di app.js, dan tidak ada session sama sekali — /admin bisa
// diakses tanpa pernah login. Sekarang password dibandingkan dalam bentuk
// hash (lihat utils/passwordUtil.js) dan status login disimpan di session.

const env = require('../config/env');
const { verifyPassword } = require('../utils/passwordUtil');

function showLoginForm(req, res) {
    res.render('login', {
        errorMessage: req.flash('error')[0] || null,
    });
}

function login(req, res) {
    const { username, password } = req.body;

    const usernameValid = username === env.adminUsername;
    const passwordValid = usernameValid && verifyPassword(password, env.adminPasswordHash);

    if (!usernameValid || !passwordValid) {
        req.flash('error', 'Username atau password salah.');
        return res.redirect('/login');
    }

    req.session.isAdmin = true;
    req.session.adminUsername = username;
    res.redirect('/admin');
}

function logout(req, res) {
    req.session.destroy(() => {
        res.redirect('/login');
    });
}

module.exports = { showLoginForm, login, logout };
