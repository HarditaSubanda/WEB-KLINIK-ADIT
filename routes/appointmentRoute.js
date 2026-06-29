// routes/appointmentRoute.js
// Route booking yang bisa diakses publik (tanpa login).
const express = require('express');
const router = express.Router();
const AppointmentController = require('../controllers/AppointmentController');

router.get('/booking', AppointmentController.showBookingForm);
router.post('/booking', AppointmentController.createBooking);

module.exports = router;
