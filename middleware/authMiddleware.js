// middleware/authMiddleware.js
// SEBELUMNYA: route /admin tidak dilindungi apapun — siapa saja yang tahu
// URL-nya bisa langsung membuka dashboard admin tanpa login.
// Middleware ini menutup celah itu dengan memeriksa session.

function requireAdminAuth(req, res, next) {
    if (req.session && req.session.isAdmin) {
        return next();
    }

    req.flash('error', 'Silakan login terlebih dahulu untuk mengakses halaman ini.');
    return res.redirect('/login');
}

module.exports = { requireAdminAuth };
