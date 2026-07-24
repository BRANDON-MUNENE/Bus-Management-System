const express = require("express");

const router = express.Router();

const reportController = require(
    "../controllers/reportController"
);

// Dashboard summary
router.get(
    "/summary",
    reportController.getSummary
);

// Booking status
router.get(
    "/booking-status",
    reportController.getBookingStatusSummary
);

// Payment status
router.get(
    "/payment-status",
    reportController.getPaymentStatusSummary
);

// Route performance
router.get(
    "/routes",
    reportController.getRoutePerformance
);

// Recent bookings
router.get(
    "/recent-bookings",
    reportController.getRecentBookings
);

// Date filter
router.get(
    "/bookings",
    reportController.getBookingsByDateRange
);

// Revenue filter
router.get(
    "/revenue",
    reportController.getRevenueByDateRange
);

module.exports = router;