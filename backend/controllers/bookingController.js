const Booking = require("../models/bookingModel");

// Validate booking details
const validateBooking = (bookingData) => {
    const {
        passenger_id,
        schedule_id,
        seat_number,
        booking_status,
        payment_status
    } = bookingData;

    if (
        !passenger_id ||
        !schedule_id ||
        !seat_number ||
        !booking_status ||
        !payment_status
    ) {
        return "Please complete all booking fields.";
    }

    if (String(seat_number).trim().length === 0) {
        return "Please enter a valid seat number.";
    }

    const allowedBookingStatuses = [
        "Confirmed",
        "Cancelled",
        "Completed"
    ];

    const allowedPaymentStatuses = [
        "Pending",
        "Paid",
        "Refunded"
    ];

    if (
        !allowedBookingStatuses.includes(
            booking_status
        )
    ) {
        return "Invalid booking status.";
    }

    if (
        !allowedPaymentStatuses.includes(
            payment_status
        )
    ) {
        return "Invalid payment status.";
    }

    return null;
};

// Handle database errors
const handleBookingError = (err, res) => {
    if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
            success: false,
            message:
                "This seat has already been booked for the selected schedule."
        });
    }

    if (err.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(400).json({
            success: false,
            message:
                "The selected passenger or schedule does not exist."
        });
    }

    return res.status(500).json({
        success: false,
        message: err.message
    });
};

// Get all bookings
const getBookings = (req, res) => {
    Booking.getAllBookings((err, results) => {
        if (err) {
            console.error("Get bookings error:", err);

            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json(results);
    });
};

// Get one booking
const getBookingById = (req, res) => {
    const bookingId = req.params.id;

    Booking.getBookingById(
        bookingId,
        (err, results) => {
            if (err) {
                console.error(
                    "Get booking error:",
                    err
                );

                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Booking not found."
                });
            }

            res.json(results[0]);
        }
    );
};

// Add booking
const createBooking = (req, res) => {
    const validationError =
        validateBooking(req.body);

    if (validationError) {
        return res.status(400).json({
            success: false,
            message: validationError
        });
    }

    const bookingData = {
        ...req.body,
        seat_number:
            String(req.body.seat_number)
                .trim()
                .toUpperCase()
    };

    Booking.addBooking(
        bookingData,
        (err) => {
            if (err) {
                console.error(
                    "Create booking error:",
                    err
                );

                return handleBookingError(err, res);
            }

            res.status(201).json({
                success: true,
                message: "Booking added successfully."
            });
        }
    );
};

// Update booking
const updateBooking = (req, res) => {
    const bookingId = req.params.id;

    const validationError =
        validateBooking(req.body);

    if (validationError) {
        return res.status(400).json({
            success: false,
            message: validationError
        });
    }

    const bookingData = {
        ...req.body,
        seat_number:
            String(req.body.seat_number)
                .trim()
                .toUpperCase()
    };

    Booking.updateBooking(
        bookingId,
        bookingData,
        (err, result) => {
            if (err) {
                console.error(
                    "Update booking error:",
                    err
                );

                return handleBookingError(err, res);
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Booking not found."
                });
            }

            res.json({
                success: true,
                message: "Booking updated successfully."
            });
        }
    );
};

// Delete booking
const deleteBooking = (req, res) => {
    const bookingId = req.params.id;

    Booking.deleteBooking(
        bookingId,
        (err, result) => {
            if (err) {
                console.error(
                    "Delete booking error:",
                    err
                );

                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Booking not found."
                });
            }

            res.json({
                success: true,
                message: "Booking deleted successfully."
            });
        }
    );
};

module.exports = {
    getBookings,
    getBookingById,
    createBooking,
    updateBooking,
    deleteBooking
};