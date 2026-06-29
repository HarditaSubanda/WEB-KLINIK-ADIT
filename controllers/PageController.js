// controllers/PageController.js
// Halaman statis sederhana — tidak ada logic database di sini.

function showHome(req, res) {
    res.render('home', {
        sukses: req.query.pesan === 'sukses',
    });
}

function showInformasi(req, res) {
    res.render('informasi');
}

module.exports = { showHome, showInformasi };
