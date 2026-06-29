// utils/diseaseInfo.js
// Informasi statis untuk 5 penyakit yang diprediksi sistem. Key di sini
// HARUS PERSIS SAMA dengan nama kelas yang dihasilkan LabelEncoder pada
// notebook training (lihat output 'Classes': ['DBD','Diare','ISPA',
// 'Malaria','Tifoid']) — supaya hasil dari FastAPI ('prediksi_utama',
// 'penyakit' pada tiap item top3) bisa langsung dipakai sebagai key
// untuk lookup di sini tanpa mapping tambahan.
//
// Catatan: saranAwal sengaja berisi anjuran umum yang aman (istirahat,
// minum cukup, kapan harus ke fasilitas kesehatan) — BUKAN dosis obat
// atau instruksi pengobatan spesifik, karena sistem ini adalah alat
// bantu keputusan awal, bukan pengganti tenaga medis.

const DISEASE_INFO = {
    Malaria: {
        namaPenyakit: 'Malaria',
        penjelasanSingkat:
            'Penyakit infeksi yang disebabkan oleh parasit Plasmodium, ditularkan melalui gigitan nyamuk Anopheles betina yang terinfeksi.',
        gejalaUmum: ['Demam tinggi berkala', 'Menggigil', 'Sakit kepala', 'Nyeri otot', 'Berkeringat banyak'],
        saranAwal: [
            'Segera periksakan diri ke fasilitas kesehatan untuk tes darah (RDT/mikroskopis malaria).',
            'Istirahat cukup dan jaga asupan cairan tubuh.',
            'Gunakan kelambu/obat anti-nyamuk untuk mencegah penularan lebih lanjut.',
        ],
    },
    DBD: {
        namaPenyakit: 'Demam Berdarah Dengue (DBD)',
        penjelasanSingkat:
            'Penyakit infeksi virus dengue yang ditularkan melalui gigitan nyamuk Aedes aegypti, dapat menyebabkan penurunan jumlah trombosit yang signifikan.',
        gejalaUmum: ['Demam tinggi mendadak', 'Ruam merah pada kulit', 'Nyeri otot dan sendi', 'Sakit kepala berat', 'Mual/muntah'],
        saranAwal: [
            'Segera ke fasilitas kesehatan terdekat, terutama bila demam tidak turun setelah 2–3 hari.',
            'Perbanyak minum cairan (air putih, oralit, jus buah) untuk mencegah dehidrasi.',
            'Waspadai tanda bahaya: nyeri perut hebat, muntah terus-menerus, gusi berdarah, atau lemas mendadak — segera ke IGD bila muncul.',
        ],
    },
    Tifoid: {
        namaPenyakit: 'Tifoid (Demam Tifoid)',
        penjelasanSingkat:
            'Infeksi bakteri Salmonella typhi yang umumnya menular melalui makanan atau air yang terkontaminasi.',
        gejalaUmum: ['Demam yang meningkat bertahap', 'Sakit kepala', 'Mual', 'Nyeri perut', 'Lemas'],
        saranAwal: [
            'Periksakan diri ke dokter untuk tes darah (Widal/Tubex/kultur) guna memastikan diagnosis.',
            'Jaga kebersihan makanan dan minuman, masak hingga matang.',
            'Istirahat total dan konsumsi makanan lunak yang mudah dicerna.',
        ],
    },
    ISPA: {
        namaPenyakit: 'ISPA (Infeksi Saluran Pernapasan Akut)',
        penjelasanSingkat:
            'Infeksi yang menyerang saluran pernapasan (hidung, tenggorokan, hingga paru-paru), umumnya disebabkan oleh virus atau bakteri.',
        gejalaUmum: ['Batuk', 'Pilek', 'Demam', 'Sesak napas', 'Sakit tenggorokan'],
        saranAwal: [
            'Istirahat cukup dan perbanyak minum air hangat.',
            'Gunakan masker untuk mencegah penularan ke orang lain.',
            'Segera ke fasilitas kesehatan bila sesak napas memberat atau demam tinggi berlangsung lebih dari 3 hari.',
        ],
    },
    Diare: {
        namaPenyakit: 'Diare',
        penjelasanSingkat:
            'Kondisi buang air besar dengan konsistensi lebih cair dari biasanya, dengan frekuensi lebih sering, umumnya disebabkan oleh infeksi atau makanan yang tidak higienis.',
        gejalaUmum: ['Buang air besar cair berulang', 'Mual', 'Muntah', 'Nyeri perut', 'Demam ringan'],
        saranAwal: [
            'Perbanyak minum cairan oralit untuk mencegah dehidrasi.',
            'Tetap makan makanan ringan yang mudah dicerna, hindari makanan pedas/berlemak.',
            'Segera ke fasilitas kesehatan bila diare berlangsung lebih dari 2 hari, disertai darah, atau tanda dehidrasi berat (lemas, mata cekung, jarang buang air kecil).',
        ],
    },
};

function getDiseaseInfo(diseaseKey) {
    return (
        DISEASE_INFO[diseaseKey] || {
            namaPenyakit: diseaseKey,
            penjelasanSingkat: 'Informasi tambahan untuk penyakit ini belum tersedia.',
            gejalaUmum: [],
            saranAwal: ['Silakan berkonsultasi dengan dokter atau tenaga kesehatan untuk informasi lebih lanjut.'],
        }
    );
}

module.exports = { DISEASE_INFO, getDiseaseInfo };
