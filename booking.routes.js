const express = require("express");
const router = express.Router();

const { createBooking } = require("../controllers/booking.controller");

// POST /api/booking
router.post("/", createBooking);

module.exports = router;   // ✅ REQUIRED
