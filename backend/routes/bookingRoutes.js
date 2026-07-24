const express = require("express");

const router = express.Router();

const bookingController = require(
    "../controllers/bookingController"
);

// Get all bookings
router.get(
    "/",
    bookingController.getBookings
);

// Get one booking
router.get(
    "/:id",
    bookingController.getBookingById
);

// Add booking
router.post(
    "/",
    bookingController.createBooking
);

// Update booking
router.put(
    "/:id",
    bookingController.updateBooking
);

// Delete booking
router.delete(
    "/:id",
    bookingController.deleteBooking
);

module.exports = router;