// utils/passwordUtil.js
// Hashing password admin menggunakan crypto.scrypt (modul bawaan Node.js).
// Tidak memakai dependency eksternal supaya tidak ada langkah build/native
// tambahan saat deployment ke Vercel.

const crypto = require('crypto');

const KEY_LENGTH = 64;

/**
 * Membuat hash dari password polos.
 * Format hasil: "<salt_hex>:<derivedKey_hex>"
 * @param {string} plainPassword
 * @returns {string} hash yang siap disimpan di environment variable / database
 */
function hashPassword(plainPassword) {
    const salt = crypto.randomBytes(16).toString('hex');
    const derivedKey = crypto.scryptSync(plainPassword, salt, KEY_LENGTH);
    return `${salt}:${derivedKey.toString('hex')}`;
}

/**
 * Memverifikasi password polos terhadap hash yang tersimpan.
 * Menggunakan timingSafeEqual agar tahan terhadap timing attack.
 * @param {string} plainPassword
 * @param {string} storedHash
 * @returns {boolean}
 */
function verifyPassword(plainPassword, storedHash) {
    if (!plainPassword || !storedHash || !storedHash.includes(':')) {
        return false;
    }

    const [salt, key] = storedHash.split(':');
    const keyBuffer = Buffer.from(key, 'hex');
    const derivedKey = crypto.scryptSync(plainPassword, salt, KEY_LENGTH);

    // Buffer harus sama panjang sebelum dibandingkan, kalau tidak
    // timingSafeEqual akan melempar error.
    if (keyBuffer.length !== derivedKey.length) {
        return false;
    }

    return crypto.timingSafeEqual(keyBuffer, derivedKey);
}

module.exports = { hashPassword, verifyPassword };
